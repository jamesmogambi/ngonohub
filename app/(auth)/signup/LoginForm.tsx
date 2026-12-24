"use client";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useRef, useState } from "react";
import MyButton from "../MyButton";
import MyTextInput from "../MyTextInput";
import Link from "next/link";
import { useDialogStore } from "@/store/useDialogStore";
import { useRouter } from "next/navigation";
import { SignIn } from "@clerk/nextjs";
import { useSignIn } from "@clerk/nextjs/legacy";

interface Prop {
    className?: string;
    children?: React.ReactNode;
}

const schema = z.object({
    email: z.string({ required_error: "Please Enter Email ID." }).email("Invalid email address"),

    password: z
        .string({ required_error: "Please enter your password.." })
        .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const codeSchema = z.object({
    code: z.string().min(6, "Please enter the code sent to your email."),
});

type CodeFormData = z.infer<typeof codeSchema>;

const LoginForm = ({ children, className }: Prop) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const { signIn, setActive } = useSignIn();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);
    const [step, setStep] = useState<"credentials" | "email_code">("credentials");
    const [codeMode, setCodeMode] = useState<"first" | "second">("first");
    const [codeLoading, setCodeLoading] = useState(false);
    const signInResource = useRef<any>(null);

    const codeForm = useForm<CodeFormData>({
        resolver: zodResolver(codeSchema),
    });

    const handleGoogleSignIn = async () => {
        setError(null);
        if (!signIn) {
            setError("Sign-in is not available at the moment.");
            return;
        }
        try {
            await signIn.authenticateWithRedirect({
                redirectUrl: "/callback",
                redirectUrlComplete: "/videos?sortBy=createdAt",
                strategy: "oauth_google",
            });
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "Google sign-in failed");
        }
    };

    const { isOpen, closeDialog } = useDialogStore();

    const [open, setOpen] = React.useState(false);

    const router = useRouter();

    const completeSignIn = async (result: any) => {
        if (result.status === "complete" && result.createdSessionId) {
            if (setActive) {
                await setActive({ session: result.createdSessionId });
            }
            setOpen(false);
            window.location.href = "/videos?sortBy=createdAt";
            return true;
        }
        return false;
    };

    const onSubmit = async (data: FormData) => {
        const { email, password } = data;

        setError(null);
        setLoader(true);
        setStep("credentials");
        const signInClient = signIn;
        signInResource.current = signInClient;

        try {
            if (!signInClient) {
                throw new Error("SignIn instance is undefined.");
            }

            const result = await signInClient.create({
                strategy: "password",
                identifier: email,
                password,
            });
            signInResource.current = result;

            if (await completeSignIn(result)) {
                return;
            }

            if (result.status === "needs_client_trust" || result.status === "needs_second_factor") {
                const hasEmailCode = result.supportedSecondFactors?.some(
                    (factor) => factor.strategy === "email_code",
                );

                if (hasEmailCode) {
                    const prepared = await result.prepareSecondFactor({ strategy: "email_code" });
                    signInResource.current = prepared;
                    setCodeMode("second");
                    setStep("email_code");
                    setError("Enter the code sent to your email to continue.");
                    return;
                }

                setError("This sign-in requires a verification method that isn't available.");
                return;
            }

            if (result.status === "needs_new_password") {
                setOpen(false);
                router.push("/restore-password");
                return;
            }

            if (result.status === "needs_protect_check") {
                setError("Additional verification is required. Please try again.");
                return;
            }

            setError("Sign-in is not complete. Please try again.");
        } catch (error: any) {
            if (!signInClient) {
                setError("Sign-in is not available. Please try again.");
                return;
            }
            const errorCode = error?.code ?? error?.errors?.[0]?.code;
            const errorMessage = error?.errors?.[0]?.message ?? error?.message;

            if (
                errorCode === "strategy_for_user_invalid" ||
                errorMessage === "Invalid verification strategy"
            ) {
                try {
                    const emailSignIn = await signInClient.create({
                        strategy: "email_code",
                        identifier: email,
                    });
                    signInResource.current = emailSignIn;

                    if (await completeSignIn(emailSignIn)) {
                        return;
                    }

                    if (emailSignIn.status === "needs_first_factor") {
                        setCodeMode("first");
                        setStep("email_code");
                        setError(
                            "This account doesn't use a password. Enter the code sent to your email.",
                        );
                        return;
                    }

                    setError("Sign-in is not complete. Please try again.");
                    return;
                } catch {
                    setError(
                        "This account doesn't use a password. Continue with Google to sign in.",
                    );
                    return;
                }
            }

            setError(error.errors?.[0]?.message || "Login failed");
        } finally {
            setLoader(false);
        }
    };

    const onCodeSubmit = async (data: CodeFormData) => {
        setError(null);
        setCodeLoading(true);

        try {
            const resource = signInResource.current;
            if (!resource) {
                throw new Error("SignIn instance is undefined.");
            }

            const result =
                codeMode === "second"
                    ? await resource.attemptSecondFactor({
                          strategy: "email_code",
                          code: data.code,
                      })
                    : await resource.attemptFirstFactor({
                          strategy: "email_code",
                          code: data.code,
                      });

            if (await completeSignIn(result)) {
                return;
            }

            if (result.status === "needs_client_trust" || result.status === "needs_second_factor") {
                setError("Additional verification is required.");
                return;
            }

            setError("Sign-in is not complete. Please try again.");
        } catch (error: any) {
            setError(error.errors?.[0]?.message || "Invalid code. Please try again.");
        } finally {
            setCodeLoading(false);
        }
    };

    const resetToCredentials = () => {
        setStep("credentials");
        setError(null);
        codeForm.reset();
    };

    // handle forgot password
    const handleForgotPassword = () => {
        console.log("forgot password clicked");
        // You can implement the forgot password logic here
        // For example, redirect to a forgot password page or open a dialog
        router.push("/restore-password");
        setOpen(false);
    };

    // handle sign up
    const handleSignup = () => {
        router.push("/signup");
        setOpen(false);
    };

    return (
        <div className={cn("", className)}>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button className="hover:bg-transparent hover:text-white" variant="ghost">
                        {children}
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] text-light rounded-none border-none bg-purple-darker">
                    <DialogHeader>
                        <DialogTitle className="text-[20px]  text-white font-medium">
                            Sign In
                        </DialogTitle>
                    </DialogHeader>

                    <form
                        onSubmit={
                            step === "credentials"
                                ? handleSubmit(onSubmit)
                                : codeForm.handleSubmit(onCodeSubmit)
                        }
                        className="space-y-5 mt-4"
                    >
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={loading}
                            className="w-full flex items-center cursor-pointer justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-400 hover:bg-blue-500 rounded-none border border-gray-600 transition-colors"
                        >
                            <div className="bg-white rounded-full p-1 flex items-center justify-center">
                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    className="shrink-0"
                                >
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.65H2.18v2.84C3.99 20.53 7.7 23 12 23"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s0-1.43.35-2.09V7.07H2.18C1.43 8.55.5 10.22.5 12.25S1.43 15.95 2.18 17.43h3.66c-.87-1.56-1.23-3.34-1.23-3.34z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 5.39c1.62 0 3.06.4 4.21 1.15l3.57-2.77C17.45 2.48 14.84 1.5 12 1.5 7.7 1.5 3.99 4.04 2.18 7.07h3.66c.87-1.56 2.28-2.66 4.16-2.68z"
                                    />
                                </svg>
                            </div>
                            Continue with Google
                        </button>
                        {step === "credentials" ? (
                            <>
                                <div className="space-y-3">
                                    <MyTextInput
                                        placeholder="Email"
                                        name="email"
                                        register={register}
                                        error={errors.email?.message}
                                    />
                                    <MyTextInput
                                        placeholder="Password"
                                        name="password"
                                        type="password"
                                        register={register}
                                        error={errors.password?.message}
                                    />
                                </div>

                                {error && <p className="text-sm text-red-600">{error}</p>}

                                <MyButton
                                    label={loading ? "Submiting ..." : "Sign in"}
                                    type="submit"
                                />
                            </>
                        ) : (
                            <>
                                {error && <p className="text-sm text-red-600">{error}</p>}

                                <MyTextInput
                                    placeholder="Enter code"
                                    name="code"
                                    type="text"
                                    register={codeForm.register}
                                    error={codeForm.formState.errors.code?.message}
                                />

                                <MyButton
                                    label={codeLoading ? "Verifying..." : "Verify Code"}
                                    type="submit"
                                />

                                <button
                                    type="button"
                                    onClick={resetToCredentials}
                                    className="text-[12px] text-white text-center cursor-pointer w-full"
                                >
                                    Use a different method
                                </button>
                            </>
                        )}
                    </form>

                    <div className="flex flex-col w-full">
                        <div className="pb-4 flex justify-center border-b-[0.1px] border-gray-700">
                            <button
                                // href={"#"}
                                onClick={handleForgotPassword}
                                className="text-[12px] text-white text-center cursor-pointer"
                            >
                                Forgot Password?
                            </button>
                        </div>
                        <div className="flex justify-center">
                            <div className="flex items-center gap-1 py-4">
                                <span className="text-[11px]">No account?</span>
                                <button
                                    className="text-primary cursor-pointer font-medium text-[12px]"
                                    onClick={handleSignup}
                                >
                                    Sign Up
                                </button>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default LoginForm;
