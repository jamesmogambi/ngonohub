"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useClerk } from "@clerk/nextjs";
import { toast } from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import { Button } from "@/components/ui/button";
import TextInput from "./TextInput";
import MyButton from "../(auth)/MyButton";
import { cn } from "@/lib/utils";

const schema = z.object({
    currentPassword: z.string().min(6, "Current password must be at least 6 characters"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
    // confirmPassword: z
    //   .string()
    //   .min(6, "Confirm password must be at least 6 characters"),
});
// .refine((data) => data.newPassword === data.confirmPassword, {
//   message: "Passwords do not match",
//   path: ["confirmPassword"],
// });

type FormData = z.infer<typeof schema>;

const ChangePasswordForm = ({ className }: { className?: string }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const { user } = useClerk();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const onSubmit = async (data: FormData) => {
        setError(false);
        setLoading(true);
        try {
            if (user) {
                await user.updatePassword({
                    currentPassword: data.currentPassword,
                    newPassword: data.newPassword,
                });

                toast.custom(() => <SuccessToast message="Password updated successfully!" />);
                reset();
            }
        } catch (error: any) {
            console.error("Error updating password:", error);
            setError(error.errors[0]?.message || "Error updating password");

            toast.custom(() => <ErrorToast message="Failed to update password!" />);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn(className)}>
            <h2 className="">Change Password</h2>

            <div className="space-y-6 mt-4">
                <TextInput
                    type="password"
                    name="currentPassword"
                    register={register}
                    label="Current Password"
                    error={errors.currentPassword?.message}
                />
                <TextInput
                    type="password"
                    name="newPassword"
                    register={register}
                    label="New Password"
                    error={errors.newPassword?.message}
                />
            </div>

            {error && <p className="text-red-600 text-[13px]">{error}</p>}
            <Button
                type="submit"
                disabled={loading}
                className="bg-primary hover:shadow-2xs rounded-none p-5 my-6 px-10 mb-6 text-white"
            >
                {loading ? "Updating..." : "Change Password"}
            </Button>
        </form>
    );
};

export default ChangePasswordForm;
