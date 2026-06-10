"use client";
import React, {useState} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import MyTextInput from "./MyTextInput";
import MyButton from "./MyButton";
import {useSignUp} from "@clerk/nextjs";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import ErrorToast from "@/components/Toasts/ErrorToast";
import SuccessToast from "@/components/Toasts/SuccessToast";

const schema = z.object({
    username: z
        .string({required_error: "Please Enter your name."})
        .min(2, "Username must be at least 4 characters"),
    email: z
        .string({required_error: "Please Enter Email ID."})
        .email("Invalid email address"),

    password: z
        .string({required_error: "Please enter your password.."})
        .min(6, "Password must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const SignUpForm = () => {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);

    const {isLoaded, signUp} = useSignUp();
    const onSubmit = async (data: FormData) => {
        setError(null);
        const {email, password, username} = data;

        if (!isLoaded || !signUp) {
            setError(
                "Sign up is not available at the moment. Please try again later."
            );
            return;
        }

        setLoader(true);
        try {
            await signUp.create({emailAddress: email, password, username});
            await signUp.prepareEmailAddressVerification({strategy: "email_code"});
            toast.custom(() => (
                <SuccessToast message="Email verification code has been sent to your email."/>
            ));
            router.push("/verify-email");
        } catch (err: any) {
            setError(err.errors[0]?.message || "Sign up failed");
        } finally {
            setLoader(false);
        }
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <h1>Sign Up</h1>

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
            <MyButton label={loading ? "Submiting ..." : "Register"} type="submit"/>

            <p className="text-[#a5a1ad] text-[12px] font-normal text-center">
                By clicking the sign up button you are agreeing to the{" "}
                <span className="text-primary">Terms and conditions</span> and{" "}
                <span className="text-primary">Privacy policy</span>
            </p>
        </form>
    );
};

export default SignUpForm;
