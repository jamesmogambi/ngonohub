"use client";
import React, { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useClerk } from "@clerk/nextjs";
import { toast } from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import TextInput from "./TextInput";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MyTextArea from "./MyTextArea";
import SelectInput from "./SelectInput";
// import { createPlaylist } from "@/actions/playlist";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";

const schema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    description: z.string().min(1, { message: "Description is required" }),
    visibility: z.string(),
});

type FormData = z.infer<typeof schema>;

const wait = () => new Promise((resolve) => setTimeout(resolve, 1000));
const PlayListForm = ({ className }: { className?: string }) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        setValue,
        watch,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            title: "",
            description: "",
            visibility: "Public",
        },
    });

    const router = useRouter();

    const [isPending, startTransition] = useTransition();
    const { user } = useClerk();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const [open, setOpen] = React.useState(false);

    // Watch values for select inputs
    const visibilityValue = watch("visibility");

    const handleSelectChange = (value: any, name: keyof FormData) => {
        setValue(name, value);
    };

    const onSubmit = async (data: FormData) => {
        setError(false);
        setLoading(true);

        startTransition(async () => {
            try {
                console.log("playlist form values", data);
                const { description, title, visibility } = data;

                if (user) {
                    /*
                    await createPlaylist({
                      title,
                      description,
                      userId: user.id,
                      visibility,
                      videoIds: [], // pass actual video IDs if needed
                    });
                    */

                    toast.custom(() => (
                        <SuccessToast message={`Playlist ${title} created successfully`} />
                    ));
                    reset();
                    wait().then(() => {
                        setOpen(false);
                        router.refresh();
                    });
                    //   setOpen(false);
                }
            } catch (error: any) {
                console.error("Error creating playlist:", error);
                setError(error?.message || "Error creating playlist");

                toast.custom(() => <ErrorToast message="Failed to create playlist!" />);
            } finally {
                setLoading(false);
            }
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger className="bg-purple-darker text-light cursor-pointer p-3 px-4">
                New Playlist
            </DialogTrigger>
            <DialogContent className=" border-none bg-purple-darker rounded-none w-[400px]">
                <DialogTitle className="text-sm font-light">New Playlist</DialogTitle>
                <form onSubmit={handleSubmit(onSubmit)} className={cn(className)}>
                    <div className="space-y-3 mt-4">
                        <TextInput
                            type="text"
                            name="title"
                            register={register}
                            label="Title"
                            error={errors.title?.message}
                            inputClass="bg-purple-dark"
                        />
                        <MyTextArea
                            label="Description"
                            register={register}
                            name="description"
                            rows={3}
                            inputClass="bg-purple-dark"
                            error={errors.description?.message}
                        />

                        <SelectInput
                            label="Visibility"
                            name="visibility"
                            register={register}
                            options={["Public", "Private"]}
                            onChange={handleSelectChange}
                            //   value={visibilityValue}
                            inputClass="bg-purple-dark"
                            defaultValue={"Public"}
                        />
                    </div>

                    {error && <p className="text-red-600 text-[13px]">{error}</p>}
                    <Button
                        type="submit"
                        disabled={loading}
                        className="bg-primary w-full hover:shadow-2xs rounded-none p-5 my-6 px-10 mb-6 text-white"
                    >
                        {loading ? "Creating..." : "Create"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default PlayListForm;
