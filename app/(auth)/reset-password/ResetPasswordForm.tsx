"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import MyTextInput from "../MyTextInput";
import MyButton from "../MyButton";
import SuccessToast from "@/components/Toasts/SuccessToast";
import { toast } from "sonner";
import { useSignIn } from "@clerk/nextjs/legacy";
import PasswordResetCodeForm from "./PasswordResetCodeForm";

const schema = z
    .object({
        password: z
            .string({ required_error: "Please enter your password.." })
            .min(6, "Password must be at least 6 characters"),

        password2: z
            .string({ required_error: "Please enter your password.." })
            .min(6, "Password must be at least 6 characters"),
    })
    .refine((data) => data.password === data.password2, {
        message: "Passwords do not match",
        path: ["password2"], // Show error on the confirm password field
    });

type FormData = z.infer<typeof schema>;

const ResetPasswordForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const { signIn, setActive } = useSignIn();
    const router = useRouter();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);
    const [showPasswordResetForm, setShowPasswordResetForm] = useState<any>(false);
    const [code, setCode] = useState<any>(null);
    const [secondFactor, setSecondFactor] = useState(false);

    // Reset the user's password.
    // Upon successful reset, the user will be
    // signed in and redirected to the home page
    const onSubmit = async (data: FormData) => {
        setError(null);
        const { password } = data;

        setLoader(true);
        try {
            if (!signIn) {
                setError("❌ Unable to reset password. Please try again later.");
                setLoader(false);
                return;
            }

            const result = await signIn.attemptFirstFactor({
                strategy: "reset_password_email_code",
                code,
                password,
            });

            if (!result) {
                throw new Error("Unexpected null result from signIn");
            }

            if (result.status === "needs_second_factor") {
                setSecondFactor(true);
                setError("");
            } else if (result.status === "complete") {
                setActive({ session: result.createdSessionId });
                setError("");

                toast.custom(() => <SuccessToast message="✅ Password reset successful! " />);
                setShowPasswordResetForm(true);

                // redirect user  to home page
                router.push("/");
            } else {
                console.log(result);
            }

            // user is signed in after successful update of password
            setShowPasswordResetForm(true);
        } catch (err: any) {
            setError(err.errors?.[0]?.message || "❌ Invalid code or password");
        } finally {
            setLoader(false);
        }
    };

    const onPasswordResetCode = (code: any) => {
        setCode(code);
        setShowPasswordResetForm(true);
    };

    return (
        <>
            {showPasswordResetForm ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <h1>Reset Password</h1>

                    <div className="space-y-3">
                        <MyTextInput
                            placeholder="New Password"
                            name="password"
                            type="password"
                            register={register}
                            error={errors.password?.message}
                        />

                        <MyTextInput
                            placeholder="Confirm Password"
                            name="password2"
                            type="password"
                            register={register}
                            error={errors.password2?.message}
                        />
                    </div>

                    {error && <p className="text-sm text-primary">{error}</p>}
                    <MyButton label={loading ? "Submiting ..." : "Reset Password"} type="submit" />
                </form>
            ) : (
                <PasswordResetCodeForm onResetCode={onPasswordResetCode} />
            )}
        </>
    );
};

export default ResetPasswordForm;
