"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MyTextInput from "../MyTextInput";
import MyButton from "../MyButton";
import { useSignIn } from "@clerk/nextjs/legacy";
import { toast } from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import { useRouter } from "next/navigation";
// import PasswordResetCodeForm from "./PasswordResetCodeForm";

const schema = z.object({
    email: z.string({ required_error: "Please Enter Email ID." }).email("Invalid email address"),
});

type FormData = z.infer<typeof schema>;
const RestorePasswordForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const { signIn } = useSignIn();

    const router = useRouter();

    const onSubmit = async (data: FormData) => {
        console.log("password recover form data", data);

        const { email } = data;

        setError(null);
        setLoader(true);

        try {
            if (signIn) {
                await signIn.create({
                    strategy: "reset_password_email_code",
                    identifier: email,
                });

                toast.custom(() => <SuccessToast message="Check your email for the reset link!" />);

                // redirect user to verify-email page
                router.push("/reset-password");
            } else {
                setError("Sign-in functionality is not available.");
            }
        } catch (error: any) {
            setError(error.errors[0]?.message || "Password Reset failed");
        } finally {
            setLoader(false);
        }
    };

    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <h1 className="text-center">Password Recovery</h1>
            <h4 className="text-[12px] -mt-3 font-light text-light text-center">
                Please enter the email address you used to register
            </h4>
            <div className="space-y-3">
                <MyTextInput
                    placeholder="Email"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email?.message}
                />
            </div>
            {error && <p className="text-sm text-primary">{error}</p>}
            <MyButton label={loading ? "Submitting..." : "Recover password"} type="submit" />
        </form>
    );
};

export default RestorePasswordForm;
