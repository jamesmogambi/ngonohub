"use client";
import {Button} from "@/components/ui/button";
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
import {cn} from "@/lib/utils";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import React, {useState} from "react";
import MyButton from "../MyButton";
import MyTextInput from "../MyTextInput";
import Link from "next/link";
import {useDialogStore} from "@/store/useDialogStore";
import {useRouter} from "next/navigation";
import {SignIn, useSignIn} from "@clerk/nextjs";

interface Prop {
    className?: string;
    children?: React.ReactNode;
}

const schema = z.object({
    email: z
        .string({required_error: "Please Enter Email ID."})
        .email("Invalid email address"),

    password: z
        .string({required_error: "Please enter your password.."})
        .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;
const LoginForm = ({children, className}: Prop) => {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const {signIn} = useSignIn();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);

    const {isOpen, closeDialog} = useDialogStore();

    const [open, setOpen] = React.useState(false);

    const router = useRouter();

    const onSubmit = async (data: FormData) => {
        console.log("login form data", data);
        const {email, password} = data;

        setError(null);
        setLoader(true);

        try {
            if (signIn) {
                await signIn.create({identifier: email, password});

                // TODO: Close the dialogue after successful login programtically

                setOpen(false);

                router.push("/videos?sortBy=latest-updates");
                router.refresh();
            } else {
                throw new Error("SignIn instance is undefined.");
            }
        } catch (error: any) {
            setError(error.errors[0]?.message || "Login failed");
        } finally {
            setLoader(false);
        }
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
                    <Button
                        className="hover:bg-transparent hover:text-white"
                        variant="ghost"
                    >
                        {children}
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] text-light rounded-none border-none bg-purple-darker">
                    <DialogHeader>
                        <DialogTitle className="text-[20px]  text-white font-medium">
                            Sign In
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-4">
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
