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
// import { useResetCodeStore } from "@/store/useResetCodeStore";

// const schema = z.object({
//   code: z
//     .string({ required_error: "Please enter code." })
//     .min(2, "Email code must be at least 6 characters"),
// });

// type FormData = z.infer<typeof schema>;

// interface Prop {
//   onResetCode: any;
// }

// const PasswordResetCodeForm = ({ onResetCode }: Prop) => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<FormData>({
//     resolver: zodResolver(schema),
//   });

//   const { setActive } = useClerk();

//   const { resetCode, setResetCode, clearResetCode } = useResetCodeStore();

//   const { isLoaded, signUp } = useSignUp();
//   const [loading, setLoader] = useState(false);
//   const [error, setError] = useState<any>(null);
//   const router = useRouter();

//   const onSubmit = async (data: FormData) => {
//     const { code } = data;
//     setError(null);
//     setLoader(true);
//     try {
//       if (code) {
//         onResetCode(code);
//       } else {
//         setError("Please input the code sent to your email!");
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
//       <h1 className="text-center">Password Verification Code</h1>
//       <h4 className="text-[12px] -mt-3 font-light text-light text-center">
//         Please enter code sent to your email
//       </h4>

//       <div className="my-12">
//         <InputOTP
//           // name="code"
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
//         label={!loading ? "Verify Code" : "Verifying ..."}
//         type="submit"
//       />
//     </form>
//   );
// };

// export default PasswordResetCodeForm;
"use client";
import React, { useState } from "react";
import { z } from "zod";
import MyButton from "../MyButton";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useResetCodeStore } from "@/store/useResetCodeStore";
import { useClerk } from "@clerk/nextjs";
import { useSignUp } from "@clerk/nextjs/legacy";

const schema = z.object({
    code: z
        .string({ required_error: "Please enter code." })
        .min(6, "Email code must be at least 6 characters"),
});

interface Prop {
    onResetCode: (code: string) => void;
}

const PasswordResetCodeForm = ({ onResetCode }: Prop) => {
    const [code, setCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const { setActive } = useClerk();
    const { resetCode, setResetCode, clearResetCode } = useResetCodeStore();
    const { isLoaded, signUp } = useSignUp();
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
            if (code) {
                await onResetCode(code);
            } else {
                setError("Please input the code sent to your email!");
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
            <h1 className="text-center">Password Verification Code</h1>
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

            {error && <p className="text-sm text-red-600">{error}</p>}

            <MyButton label={!loading ? "Verify Code" : "Verifying ..."} type="submit" />
        </form>
    );
};

export default PasswordResetCodeForm;
