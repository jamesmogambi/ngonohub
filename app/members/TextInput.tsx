import {Input} from "@/components/ui/input";
import {cn} from "@/lib/utils";
import React from "react";

import {FieldError} from "react-hook-form";

interface FormInputProps {
    name: string;
    type?: string;
    register: any;
    error?: any;
    isMust?: boolean;
    className?: string;
    label: string;
    inputClass?: string;
}

const TextInput = ({
                       name,
                       type = "text",
                       register,
                       error,
                       isMust = false,
                       className = "",
                       label,
                       inputClass,
                       ...rest
                   }: FormInputProps) => {
    return (
        <div className={cn("flex flex-col w-full", className)}>
            <label className="text-white mb-3">{label}</label>
            <Input
                type={type}
                {...register(name)}
                className={cn(
                    "w-full py-6  rounded-none bg-purple-darker shadow-none focus-visible:ring-0 border-0",
                    inputClass,
                    error && "ring-1 ring-primary"
                )}
                // className={cn(
                //   "w-full placeholder-white text-light rounded-none bg-purple-dark text-center  focus-visible:ring-0 border-0    underline-offset-4  shadow-none  p-2 py-6",
                //   error && "ring-1 ring-primary"
                // )}
            />
            {error && <p className="text-primary text-[9px] mt-1">{error}</p>}
        </div>
    );
};

export default TextInput;
