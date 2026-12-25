"use client";
import ErrorToast from "@/components/Toasts/ErrorToast";
import SuccessToast from "@/components/Toasts/SuccessToast";
import { cn, getFirstLetterUppercase } from "@/lib/utils";
import { useClerk, useUser } from "@clerk/nextjs";
import { Edit, Settings, Settings2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

interface Prop {
    className?: string;
}
const ProfileHeader = ({ className }: Prop) => {
    const { user, isSignedIn, isLoaded } = useUser();
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file || !user) return;

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("file", file);

            // Upload to Clerk
            await user.setProfileImage({ file });

            // router.refresh()
            await user.reload();
            toast.custom(() => <SuccessToast message="Photo updated successfully" />);
            router.refresh();
        } catch (error: any) {
            console.error("Error updating avatar:", error);
            toast.custom(() => <ErrorToast message={error || "Error uppdating user image!"} />);
        } finally {
            setLoading(false);
        }
    };

    const handleEditClick = () => {
        router.push("?tab=edit", { scroll: false });
    };
    return (
        <div
            className={cn(
                "bg-purple-darker inline-flex flex-col items-center md:flex-row justify-between gap-6 p-2 w-full",
                className,
            )}
        >
            {/* //section 1 */}
            <div className="flex flex-col md:flex-row gap-8">
                <div className="bg-purple-dark  flex justify-center items-center relative h-[120px] w-[120px] group">
                    {isLoaded && user?.hasImage ? (
                        <Image
                            src={user.imageUrl}
                            alt={`User avatar`}
                            className=" object-cover"
                            fill
                            priority
                            quality={99}
                        />
                    ) : (
                        <span className="uppercase text-primary text-xl">
                            {getFirstLetterUppercase(user?.username || "u")}
                        </span>
                    )}

                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-1 hidden  group-hover:flex bg-transparent absolute top-2 right-1 cursor-pointer hover:bg-primary  text-primary hover:text-white"
                    >
                        <Edit className="h-4 w-4 " />
                    </button>

                    {/* Hidden File Input */}
                    <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        disabled={loading}
                    />
                </div>

                <div className="flex flex-col gap-3 justify-center">
                    {/* <div className="flex items-center gap-3">
                        <h2 className="capitalize ">{user?.username}</h2>
                        <Image alt="country" src={"/KE.svg"} height={20} width={30} priority />
                    </div> */}

                    <div
                        onClick={handleEditClick}
                        className="flex text-white justify-center cursor-pointer p-2 px-4 hover:bg-primary bg-purple-dark  items-center gap-2"
                    >
                        <Settings className="h-4 w-4" />
                        <span className="">Edit</span>
                    </div>
                </div>
            </div>

            {/* TODO:  Uncomment in future when content upload faeture will be added */}
            {/* //section 2 */}
            {/* <div className="inline-flex ">
        <div className="px-[34px]  inline-flex  justify-center flex-col items-center  border-r-[0.3px]  border-stone-700">
          <span className="text-[20px] text-white">{user.videos}</span>
          <div className="text-light ">videos</div>
        </div>
        <div className="px-[34px] inline-flex justify-center flex-col items-center border-r-[0.3px] border-stone-700">
          <span className="text-[20px] text-white">{user.views}</span>
          <div className="text-light ">views</div>
        </div>
        <div className="px-[34px] inline-flex justify-center flex-col items-center  ">
          <span className="text-[20px] text-white">{user.views}</span>
          <div className="text-light ">subscribers</div>
        </div>
      </div> */}
        </div>
    );
};

export default ProfileHeader;
