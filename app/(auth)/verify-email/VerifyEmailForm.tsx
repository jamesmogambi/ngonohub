// "use client";
// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import MyButton from "../MyButton";
// import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
// import { useSignUp, useSignIn, useSession, useClerk } from "@clerk/nextjs";

// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";
// import { createUser } from "@/actions/user";
// import { useDialogStore } from "@/store/useDialogStore";
// import SuccessToast from "@/components/Toasts/SuccessToast";

// const schema = z.object({
//   code: z
//     .string({ required_error: "Please enter code." })
//     .min(2, "Email code must be at least 6 characters"),
// });

// type FormData = z.infer<typeof schema>;

// const VerifyEmailForm = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//   });

//   const { setActive } = useClerk();

//   const { isLoaded, signUp } = useSignUp();
//   const [loading, setLoader] = useState(false);
//   const [error, setError] = useState<any>(null);
//   const router = useRouter();

//   const onSubmit = async (data: FormData) => {
//     const { code } = data;
//     setError(null);
//     setLoader(true);
//     try {
//       if (signUp) {
//         const res = await signUp.attemptEmailAddressVerification({ code });

//         if (res.createdUserId) {
//           const { createdUserId, username, createdSessionId } = res;

//           // Ensure username exists
//           if (!username) {
//             throw new Error("Username is required");
//           }

//           console.log("Creating user in DB...", createdUserId);
//           const newUser = await createUser({ uid: createdUserId, username });

//           if (!newUser) {
//             throw new Error("User creation failed");
//           }

//           console.log("✅ New user created");

//           // Sign in user
//           await setActive({ session: createdSessionId });

//           toast.custom(() => <SuccessToast message="Sign Up successful" />);
//           router.push("/");
//         }
//       } else {
//         setError("Sign-up is not loaded. Please try again later.");
//       }
//     } catch (err: any) {
//       console.error("❌ Error:", err);
//       setError(err?.errors[0]?.message || "Verification failed");
//     } finally {
//       setLoader(false);
//     }
//   };
//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//       <h1 className="text-center">Verify Email</h1>
//       <h4 className="text-[12px] -mt-3 font-light text-light text-center">
//         Please enter code sent to your email
//       </h4>

//       <div className="my-12">
//         <InputOTP
//           name="code"
//           {...register("code")}
//           className=""
//           maxLength={6}
//           pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
//         >
//           <InputOTPGroup className="w-3/4 gap-4">
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={0}
//             />
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={1}
//             />
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={2}
//             />
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={3}
//             />
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={4}
//             />
//             <InputOTPSlot
//               className="ring-stone-600 first:rounded-l-none first:border-l-none  last:rounded-r-none last:border-r-none p-8 text-xl rounded-lt-none border-stone-700 data-[active=true]:ring-primary rounded-none data-[active=true]:border-0   rounded-none border-[0.2px] "
//               index={5}
//             />
//           </InputOTPGroup>
//         </InputOTP>
//       </div>
//       {error && <p className="text-sm text-red-600">{error}</p>}
//       <MyButton
//         label={!loading ? "Verify Email" : "Verifying ..."}
//         type="submit"
//       />
//     </form>
//   );
// };

// export default VerifyEmailForm;

"use client";
import React, { useState } from "react";
import { z } from "zod";
import MyButton from "../MyButton";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createUser } from "@/server-actions/user.action";
import { trackSignUp } from "@/lib/analytics";
import SuccessToast from "@/components/Toasts/SuccessToast";
import { useClerk } from "@clerk/nextjs";
import { useSignUp } from "@clerk/nextjs/legacy";

const schema = z.object({
    code: z
        .string({ required_error: "Please enter code." })
        .min(6, "Email code must be at least 6 characters"),
});

const VerifyEmailForm = () => {
    const [code, setCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { signUp, isLoaded } = useSignUp();
    const { setActive } = useClerk();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        const result = schema.safeParse({ code });
        if (!result.success) {
            setError(result.error.errors[0]?.message || "Invalid code");
            return;
        }

        setLoading(true);
        try {
            if (!signUp) {
                setError("Sign-up is not loaded. Please try again later.");
                return;
            }

            const res = await signUp.attemptEmailAddressVerification({ code });

            if (res.createdUserId) {
                const { createdUserId, createdSessionId } = res;
                const queryUsername = new URLSearchParams(window.location.search).get("username");
                const email = signUp.emailAddress || "";
                const baseUsername = (
                    queryUsername ||
                    res.username ||
                    email.split("@")[0] ||
                    "user"
                )
                    .replace(/[^a-zA-Z0-9_-]/g, "")
                    .slice(0, 30);
                const username = baseUsername || "user";

                const userResponse = await createUser({
                    uid: createdUserId,
                    username,
                    email,
                });
                if (!userResponse.success) {
                    throw new Error(userResponse.error || "User creation failed");
                }

                if (userResponse.created) {
                    trackSignUp("email");
                }

                await setActive({ session: createdSessionId });
                toast.custom(() => <SuccessToast message="Sign Up successful" />);
                router.push("/videos");
            }
        } catch (err: any) {
            console.error("❌ Error:", err);
            setError(err?.errors?.[0]?.message || "Verification failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h1 className="text-center">Verify Email</h1>
            <h4 className="text-[12px] -mt-3 font-light text-light text-center">
                Please enter code sent to your email
            </h4>

            <div className="my-12">
                <InputOTP
                    value={code}
                    onChange={(val: string) => setCode(val)}
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                    className=""
                >
                    <InputOTPGroup className="w-3/4 gap-4">
                        {[...Array(6)].map((_, index) => (
                            <InputOTPSlot
                                key={index}
                                index={index}
                                className="ring-stone-600 p-8 text-xl border-stone-700 data-[active=true]:ring-primary data-[active=true]:border-0 border-[0.2px]"
                            />
                        ))}
                    </InputOTPGroup>
                </InputOTP>
            </div>

            {error && <p className="text-sm text-primary">{error}</p>}

            <MyButton label={!loading ? "Verify Email" : "Verifying ..."} type="submit" />
        </form>
    );
};

export default VerifyEmailForm;
