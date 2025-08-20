"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MyButton from "../MyButton";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useSignUp, useSignIn, useSession, useClerk } from "@clerk/nextjs";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createUser } from "@/actions/user";
import { useDialogStore } from "@/store/useDialogStore";
import SuccessToast from "@/components/Toasts/SuccessToast";

const schema = z.object({
  code: z
    .string({ required_error: "Please enter code." })
    .min(2, "Email code must be at least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const VerifyEmailForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { setActive } = useClerk();

  const { isLoaded, signUp } = useSignUp();
  const [loading, setLoader] = useState(false);
  const [error, setError] = useState<any>(null);
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    const { code } = data;
    setError(null);
    setLoader(true);
    try {
      if (signUp) {
        const res = await signUp.attemptEmailAddressVerification({ code });

        if (res.createdUserId) {
          const { createdUserId, username, createdSessionId } = res;

          // Ensure username exists
          if (!username) {
            throw new Error("Username is required");
          }

          console.log("Creating user in DB...", createdUserId);
          const newUser = await createUser({ uid: createdUserId, username });

          if (!newUser) {
            throw new Error("User creation failed");
          }

          console.log("✅ New user created");

          // Sign in user
          await setActive({ session: createdSessionId });

          toast.custom(() => <SuccessToast message="Sign Up successful" />);
          router.push("/");
        }
      } else {
        setError("Sign-up is not loaded. Please try again later.");
      }
    } catch (err: any) {
      console.error("❌ Error:", err);
      setError(err?.errors[0]?.message || "Verification failed");
    } finally {
      setLoader(false);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <h1 className="text-center">Verify Email</h1>
      <h4 className="text-[12px] -mt-3 font-light text-light text-center">
        Please enter code sent to your email
      </h4>

      <div className="my-12">
        <InputOTP
          name="code"
          {...register("code")}
          className=""
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
        >
          <InputOTPGroup className="w-3/4 gap-4">
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={0}
            />
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={1}
            />
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={2}
            />
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={3}
            />
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={4}
            />
            <InputOTPSlot
              className="ring-stone-600 first:rounded-l-none first:border-l-none  last:rounded-r-none last:border-r-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
              index={5}
            />
          </InputOTPGroup>
        </InputOTP>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <MyButton
        label={!loading ? "Verify Email" : "Verifying ..."}
        type="submit"
      />
    </form>
  );
};

export default VerifyEmailForm;
