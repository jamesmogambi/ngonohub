import { cn } from "@/lib/utils";
import React from "react";

interface Props {
    name: string;
    type?: string;
    register: any;
    error?: any;
    isMust?: boolean;
    className?: string;
    label: string;
    rows?: number;
    inputClass?: string;
}
const MyTextArea = ({
    rows = 5,
    name,
    type = "text",
    register,
    error,
    isMust = false,
    className = "",
    label,
    inputClass,
    ...rest
}: Props) => {
    return (
        <div>
            <label className=" text-white ">{label}</label>
            <textarea
                className={cn(
                    "w-full p-4 outline-none rounded-none  mt-3 bg-purple-darker",
                    inputClass,
                )}
                {...register(name)}
                rows={rows}
            />
        </div>
    );
};

export default MyTextArea;
