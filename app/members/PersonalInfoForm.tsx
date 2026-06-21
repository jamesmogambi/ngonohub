"use client";

import {capitalizeFirstLetter, cn} from "@/lib/utils";
import React, {useEffect, useState, useTransition} from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
import MyTextArea from "./MyTextArea";
import DatePicker from "./DatePicker";
import {Button} from "@/components/ui/button";
import {getUserInfo, saveUserInfo} from "@/server-actions/user.action";
import {toast} from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import {useRouter} from "next/navigation";
import {useClerk} from "@clerk/nextjs";

interface Prop {
    className?: string;
}

const schema = z.object({
    username: z.string().min(1, "Username is required"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.string().min(1, "Gender is required"),
    country: z.string().min(1, "Country is required"),
    city: z.string().min(1, "City is required"),
    relationship: z.string().min(1, "Relationship is required"),
    sexualOrientation: z.string().min(1, "Sexual orientation is required"),
    website: z.string().optional().or(z.literal("")),
    education: z.string().optional().or(z.literal("")),
    about: z.string().optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

const PersonalInfoForm = ({className}: Prop) => {
    const [loading, setLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
        reset,
        setValue,
        watch,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const {user} = useClerk();

    // Watch values for select inputs
    const genderValue = watch("gender");
    const countryValue = watch("country");
    const relationshipValue = watch("relationship");
    const sexualOrientationValue = watch("sexualOrientation");

    // Fetch user data on mount
    useEffect(() => {
        const fetchUser = async () => {
            const user = await getUserInfo();
            if (user && !Array.isArray(user)) {
                const formattedUser = {
                    username: user.username || "",
                    dateOfBirth: user.dateOfBirth
                        ? new Date(user.dateOfBirth).toISOString().split("T")[0]
                        : "",
                    gender: user.gender || "",
                    country: user.country || "",
                    city: user.city || "",
                    relationship: user.relationship || "",
                    sexualOrientation: user.sexualOrientation || "",
                    website: user.website || "",
                    education: user.education || "",
                    about: user.about || "",
                };
                reset(formattedUser);

                // Prepopulate select values
                setValue("gender", user.gender || "");
                setValue("country", user.country || "");
                setValue("relationship", user.relationship || "");
                setValue("sexualOrientation", user.sexualOrientation || "");
            } else {
                console.error("Unexpected user data format", user);
            }
            setLoading(false);
        };
        fetchUser();
    }, [reset, setValue]);

    const handleSelectChange = (value: any, name: keyof FormData) => {
        setValue(name, value);
    };

    // Save user data to the database
    const onSubmit = (data: FormData) => {
        startTransition(async () => {
            try {
                // Update username in Clerk
                if (user) {
                    await user?.update({username: data.username});
                }

                // Save user info in the database
                await saveUserInfo(data);
                router.refresh();
                toast.custom(() => <SuccessToast message="Profile updated successfully!"/>);

                // Scroll user to the top after successful update
                window.scrollTo({top: 0, behavior: "smooth"});
            } catch (error) {
                console.error("Error saving profile", error);
                toast.custom(() => <ErrorToast message="Failed to save profile!"/>);
            }
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn("", className)}>
            <h2 className="">Personal Information</h2>

            <div className="space-y-6 mt-4">
                <TextInput
                    label="Username"
                    name="username"
                    register={register}
                    error={errors.username?.message}
                />

                {/* // date picker */}
                <DatePicker
                    label="Date of birth"
                    name="dateOfBirth"
                    register={register}
                    error={errors.dateOfBirth?.message}
                />

                <SelectInput
                    label="Gender"
                    name="gender"
                    register={register}
                    options={["MAN", "FEMALE", "SHEMALE"]}
                    onChange={handleSelectChange}
                    value={genderValue}
                    error={errors.gender?.message}
                />

                <SelectInput
                    label="Country"
                    name="country"
                    register={register}
                    options={["Kenya"]}
                    onChange={handleSelectChange}
                    value={countryValue}
                    error={errors.country?.message}
                />
                <TextInput
                    label="City"
                    name="city"
                    register={register}
                    error={errors.city?.message}
                />

                <SelectInput
                    label="Relationship"
                    name="relationship"
                    register={register}
                    options={["SINGLE", "OPEN", "MARRIED"]}
                    onChange={handleSelectChange}
                    value={relationshipValue}
                    error={errors.relationship?.message}
                />

                <SelectInput
                    label="Sexual Orientation"
                    name="sexualOrientation"
                    register={register}
                    options={["NOT SURE", "HETERO", "GAY", "LESBIAN", "BISEXUAL"]}
                    onChange={handleSelectChange}
                    value={sexualOrientationValue}
                    error={errors.sexualOrientation?.message}
                />

                <TextInput
                    label="Website"
                    name="website"
                    register={register}
                    error={errors.website?.message}
                />
                <TextInput
                    label="Education"
                    name="education"
                    register={register}
                    error={errors.education?.message}
                />
                <MyTextArea
                    label="About Me"
                    register={register}
                    error={errors.about?.message}
                    name="about"
                />
            </div>
            <Button
                type="submit"
                disabled={isPending}
                className="bg-primary rounded-none p-5  px-10 my-6 text-white"
            >
                {isPending ? "Saving..." : "Save"}
            </Button>
        </form>
    );
};

export default PersonalInfoForm;
