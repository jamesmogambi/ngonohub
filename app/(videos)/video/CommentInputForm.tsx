"use client";
import {Input} from "@/components/ui/input";
import {cn} from "@/lib/utils";
import {useAuth} from "@clerk/nextjs";
import {Send} from "lucide-react";
import React, {useState} from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import {toast} from "sonner";
import ErrorToast from "@/components/Toasts/ErrorToast";
import SuccessToast from "@/components/Toasts/SuccessToast";
import {useRouter} from "next/navigation";

import {addComment} from "@/server-actions/comment.action";

const schema = z.object({
    comment: z.string({required_error: "Please enter comment."}).min(6),
});

type FormData = z.infer<typeof schema>;

const CommentInputForm = ({className, videoId, onCommentAdded}: {
    className?: string;
    videoId: any;
    onCommentAdded?: () => void
}) => {
    const {userId, isLoaded, isSignedIn} = useAuth();
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting},
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const [loading, setLoader] = useState(false);
    const [error, setError] = useState<any>(null);

    const onSubmit = async (data: FormData) => {
        const {comment} = data;

        setError(null);
        setLoader(true);

        try {
            if (!isSignedIn) {
                toast.custom(() => <ErrorToast message="Sign in to comment!"/>);
                return;
            }

            const res = await addComment({videoId, userId: userId || "", comment});

            if (res.success) {
                toast.custom(() => <SuccessToast message="Comment added...!"/>);
                reset();
                if (onCommentAdded) {
                    onCommentAdded();
                }
                router.refresh();
            } else {
                toast.custom(() => <ErrorToast message={res.error || "Failed to add comment"}/>);
            }
        } catch (error: any) {
            setError(error.message || "Comment failed");
            toast.custom(() => <ErrorToast message={error.message || "Error ..."}/>);
        } finally {
            setLoader(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(
                "bg-white p-4 py-6 gap-2 w-full flex flex-row justify-between items-center ",
                className,
            )}
        >
            <textarea
                {...register("comment")}
                placeholder="Write something..."
                className="text-black/80 focus:border-none focus:outline-none px-0 w-full text-lg ring-0 border-none shadow-none focus-visible:ring-0 "
            />

            {isSubmitting ? (
                <div className="inline-flex items-center justify-center ">
                    <div className="animate-spin rounded-full h-7 w-7 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : (
                <button className="cursor-pointer" type="submit">
                    <Send className="text-primary h-6 w-6"/>
                </button>
            )}
        </form>
    );
};

export default CommentInputForm;
