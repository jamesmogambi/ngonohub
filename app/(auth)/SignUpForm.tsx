"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MyTextInput from "./MyTextInput";
import MyButton from "./MyButton";
import { useSignUp } from "@clerk/nextjs/legacy";
import { useClerk } from "@clerk/nextjs";
import { createUser } from "@/server-actions/user.action";
import { trackSignUp } from "@/lib/analytics";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import ErrorToast from "@/components/Toasts/ErrorToast";
import SuccessToast from "@/components/Toasts/SuccessToast";

const schema = z.object({
    username: z
        .string({ required_error: "Please Enter your name." })
        .min(2, "Username must be at least 4 characters"),
    email: z.string({ required_error: "Please Enter Email ID." }).email("Invalid email address"),

    password: z
        .string({ required_error: "Please enter your password.." })
        .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const SignUpForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);
    const { setActive } = useClerk();
    const signUpResource = useRef<any>(null);
    const submittedUsernameRef = useRef("");
    const protectContainerRef = useRef<HTMLDivElement>(null);
    const [activeProtectCheck, setActiveProtectCheck] = useState<any>(null);
    const [protectLoading, setProtectLoading] = useState(false);
    const [protectError, setProtectError] = useState<string | null>(null);

    const { isLoaded, signUp } = useSignUp();
    const handleGoogleSignUp = async () => {
        setError(null);
        if (!signUp) {
            setError("Sign-up is not available at the moment.");
            return;
        }
        try {
            await signUp.authenticateWithRedirect({
                redirectUrl: "/callback",
                redirectUrlComplete: "/verify-email",
                strategy: "oauth_google",
            });
        } catch (err: any) {
            console.error("Google sign-up error:", err);
            setError(err?.errors?.[0]?.message || err?.message || "Google sign-up failed");
        }
    };
    const finalizeSignUp = useCallback(
        async (resource: any, fallbackUsername?: string) => {
            const userId = resource?.createdUserId;
            if (!userId) {
                setError("Sign-up is complete but no user was created. Please try again.");
                return;
            }

            setLoader(true);
            try {
                const userResponse = await createUser({
                    uid: userId,
                    username: resource.username || fallbackUsername || "",
                    email: resource.emailAddress || "",
                });

                if (!userResponse.success) {
                    setError(userResponse.error || "User creation failed");
                    return;
                }

                if (userResponse.created) {
                    trackSignUp("email");
                }

                if (resource.createdSessionId && setActive) {
                    await setActive({ session: resource.createdSessionId });
                }

                toast.custom(() => <SuccessToast message="Account created successfully." />);
                router.push("/videos");
            } catch (err: any) {
                setError(err?.message || "User creation failed");
            } finally {
                setLoader(false);
            }
        },
        [setActive, setError, setLoader, router],
    );

    useEffect(() => {
        if (!activeProtectCheck) return;

        let cancelled = false;
        const controller = new AbortController();

        const run = async () => {
            setProtectLoading(true);
            setProtectError(null);
            try {
                const mod: any = await import(/* webpackIgnore: true */ activeProtectCheck.sdkUrl);
                if (cancelled) return;
                if (typeof mod.default !== "function") {
                    throw new Error("Protect challenge failed to load.");
                }

                const proofToken = await mod.default(protectContainerRef.current, {
                    token: activeProtectCheck.token,
                    uiHints: activeProtectCheck.uiHints,
                    signal: controller.signal,
                    setWidgetVisible: () => {},
                });

                if (cancelled) return;

                const resource = await signUpResource.current.submitProtectCheck({ proofToken });
                signUpResource.current = resource;
                setActiveProtectCheck(null);

                if (resource.status === "complete") {
                    await finalizeSignUp(resource, submittedUsernameRef.current);
                } else if (resource.protectCheck) {
                    setActiveProtectCheck(resource.protectCheck);
                } else if (resource.missingFields?.includes("protect_check")) {
                    const reloaded = await resource.reload();
                    signUpResource.current = reloaded;
                    if (reloaded.protectCheck) {
                        setActiveProtectCheck(reloaded.protectCheck);
                    } else {
                        setError("Verification could not be completed. Please try again.");
                    }
                } else if (resource.unverifiedFields?.includes("email_address")) {
                    router.push(
                        `/verify-email?username=${encodeURIComponent(submittedUsernameRef.current)}`,
                    );
                } else {
                    setError(
                        `Additional information is required: ${(resource.missingFields || []).join(", ")}`,
                    );
                }
            } catch (err: any) {
                if (!cancelled) {
                    setProtectError(
                        err?.message || "Please complete the verification to continue.",
                    );
                }
            } finally {
                if (!cancelled) setProtectLoading(false);
            }
        };

        void run();

        return () => {
            cancelled = true;
            controller.abort();
        };
    }, [
        activeProtectCheck,
        finalizeSignUp,
        router,
        setError,
        setProtectLoading,
        setProtectError,
        setActiveProtectCheck,
    ]);

    const onSubmit = async (data: FormData) => {
        setError(null);
        const { email, password, username } = data;

        if (!isLoaded || !signUp) {
            setError("Sign up is not available at the moment. Please try again later.");
            return;
        }

        setLoader(true);
        submittedUsernameRef.current = username;
        try {
            const result = await signUp.create({
                emailAddress: email,
                password,
            });
            signUpResource.current = result;

            if (result.status === "complete") {
                await finalizeSignUp(result, username);
                return;
            }

            if (result.status === "missing_requirements") {
                if (result.protectCheck || result.missingFields?.includes("protect_check")) {
                    setActiveProtectCheck(result.protectCheck || null);
                    return;
                }

                if (result.unverifiedFields?.includes("email_address")) {
                    router.push(`/verify-email?username=${encodeURIComponent(username)}`);
                    return;
                }

                setError(
                    `Additional information is required: ${(result.missingFields || []).join(", ")}`,
                );
                return;
            }

            setError("Sign-up is not complete. Please try again.");
        } catch (err: any) {
            console.error("Sign-up error:", err);

            const clerkMessage =
                err?.errors?.[0]?.message ||
                err?.errors?.[0]?.long_message ||
                err?.message ||
                "Sign up failed";

            setError(clerkMessage);
        } finally {
            setLoader(false);
        }
    };

    const backFromProtect = () => {
        setActiveProtectCheck(null);
        setProtectError(null);
        setProtectLoading(false);
    };
    return (
        <form
            onSubmit={activeProtectCheck ? (e) => e.preventDefault() : handleSubmit(onSubmit)}
            className="space-y-5"
        >
            <h1>{activeProtectCheck ? "Complete Verification" : "Sign Up"}</h1>

            {activeProtectCheck ? (
                <div className="space-y-4">
                    <p className="text-sm text-white">Complete the verification to continue.</p>
                    <div ref={protectContainerRef} className="min-h-[160px] w-full" />
                    {protectLoading && (
                        <p className="text-sm text-white">Completing verification...</p>
                    )}
                    {protectError && <p className="text-sm text-red-600">{protectError}</p>}
                    <button
                        type="button"
                        onClick={backFromProtect}
                        className="text-[12px] text-white text-center cursor-pointer w-full"
                    >
                        Back
                    </button>
                </div>
            ) : (
                <>
                    <div className="space-y-3">
                        <MyTextInput
                            placeholder="Login"
                            name="username"
                            register={register}
                            error={errors.username?.message}
                        />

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

                    {error && <p className="text-sm text-primary">{error}</p>}
                    <MyButton label={loading ? "Submiting ..." : "Register"} type="submit" />

                    <div className="pb-4 flex justify-center border-b-[0.1px] border-gray-700 mt-6">
                        <button
                            type="button"
                            onClick={handleGoogleSignUp}
                            disabled={loading}
                            className="w-full cursor-pointer flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-400 hover:bg-blue-500 rounded-none border border-gray-600 transition-colors"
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
                            Sign up with Google
                        </button>
                    </div>
                </>
            )}

            <p className="text-[#a5a1ad] text-[12px] font-normal text-center">
                By clicking the sign up button you are agreeing to the{" "}
                <span className="text-primary">Terms and conditions</span> and{" "}
                <span className="text-primary">Privacy policy</span>
            </p>
        </form>
    );
};

export default SignUpForm;
