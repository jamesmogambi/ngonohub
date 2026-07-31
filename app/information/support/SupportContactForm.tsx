"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import MyTextInput from "@/app/(auth)/MyTextInput";
import MyButton from "@/app/(auth)/MyButton";
import MyTextArea from "@/app/members/MyTextArea";
import { cn } from "@/lib/utils";
import { submitSupportForm } from "@/server-actions/support.action";

const schema = z.object({
    subject: z.enum(
        [
            "DMCA / Copyright Infringement",
            "Technical problems",
            "Inappropriate content",
            "Support request",
        ],
        {
            required_error: "Please select a subject",
        },
    ),
    email: z.string({ required_error: "Please enter your email" }).email("Invalid email address"),
    message: z
        .string({ required_error: "Please enter your message" })
        .min(10, "Message must be at least 10 characters"),
    file: z.any().optional(),
});

type FormData = z.infer<typeof schema>;

const SupportContactForm = () => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            console.log("Feedback form data:", data);

            const formData = new FormData();
            formData.append("subject", data.subject);
            formData.append("email", data.email);
            formData.append("message", data.message);
            if (data.file) {
                formData.append("file", data.file);
            }

            const result = await submitSupportForm(formData);

            if (result.success) {
                setSuccess(true);
                reset();
                setFileName(null);
            } else {
                setError(result.error || "Something went wrong. Please try again later.");
            }
        } catch (err) {
            setError("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            setValue("file", file);
        } else {
            setFileName(null);
            setValue("file", undefined);
        }
    };

    const subjects = [
        "DMCA / Copyright Infringement",
        "Technical problems",
        "Inappropriate content",
        "Support request",
    ];

    return (
        <div className="max-w-105 w-full  mx-auto p-8 bg-purple-darker rounded-none">
            <h4 className="text-white  mb-8 text-xl">Feedback</h4>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-4">
                    <label className="text-white font-medium block">Subject</label>
                    <div className="flex flex-col gap-2">
                        {subjects.map((subj) => {
                            const isSelected = watch("subject") === subj;
                            return (
                                <label
                                    key={subj}
                                    className={cn(
                                        "flex items-center space-x-4 p-4 bg-purple-dark cursor-pointer transition-all",
                                    )}
                                >
                                    <div className="relative flex items-center justify-center">
                                        <input
                                            type="radio"
                                            value={subj}
                                            {...register("subject")}
                                            className="peer appearance-none bg-purple-darker w-6 h-6 rounded-full  border-gray-600 checked:border-[#f43f5e] transition-all"
                                        />
                                        <div className="absolute w-3 h-3 rounded-full bg-[#f43f5e] opacity-0 peer-checked:opacity-100 transition-opacity" />
                                    </div>
                                    <span
                                        className={cn(
                                            "text-base",
                                            isSelected ? "text-white" : "text-gray-400",
                                        )}
                                    >
                                        {subj}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                    {errors.subject && (
                        <p className="text-[#f43f5e] text-xs mt-1">{errors.subject.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-white font-medium block">Email for reply</label>
                    <MyTextInput
                        name="email"
                        register={register}
                        error={errors.email?.message}
                        placeholder=""
                        className="text-left "
                    />
                </div>

                <div className="space-y-2">
                    <MyTextArea
                        label="Message"
                        name="message"
                        register={register}
                        error={errors.message?.message}
                        rows={6}
                        inputClass="mt-2 bg-purple-dark text-gray-400"
                    />
                    {errors.message && (
                        <p className="text-[#f43f5e] text-xs mt-1">{errors.message.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-white font-medium block">File</label>
                    <div className="relative">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="w-full p-4 bg-purple-dark text-gray-400 text-center text-sm truncate">
                            {fileName || "Upload file"}
                        </div>
                    </div>
                </div>

                {error && <p className="text-sm text-[#f43f5e]">{error}</p>}
                {success && (
                    <p className="text-sm text-green-500 bg-green-500/10 p-3 rounded">
                        Thank you for your feedback! We will get back to you soon.
                    </p>
                )}

                <div className="pt-4">
                    <MyButton
                        label={loading ? "Sending..." : "Send"}
                        type="submit"
                        className="py-6 text-lg bg-[#f43f5e] hover:bg-[#f43f5e]/90 font-medium"
                    />
                </div>p

                <div className="text-center pt-4">
                    <p className="text-gray-400 text-sm">
                        Contact us by mail{" "}
                        <a
                            href="mailto:mugambijames96@gmail.com"
                            className="text-[#f43f5e] hover:underline"
                        >
                            support@kenyadesires.com
                        </a>
                    </p>
                </div>
            </form>
        </div>
    );
};

export default SupportContactForm;
