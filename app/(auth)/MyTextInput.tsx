import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import React from "react";

import { FieldError } from "react-hook-form";

interface FormInputProps {
    name: string;
    type?: string;
    register: any;
    error?: any;
    placeholder?: string;
    isMust?: boolean;
    className?: string;
}

const MyTextInput = ({
    name,
    type = "text",
    register,
    error,
    placeholder = "Enter here",
    isMust = false,
    className = "",
    ...rest
}: FormInputProps) => {
    return (
        <div className={cn("", className)}>
            <Input
                type={type}
                {...register(name)}
                className={cn(
                    "w-full placeholder-white text-light rounded-none bg-purple-dark text-center  focus-visible:ring-0 border-0    underline-offset-4  shadow-none  p-2 py-6",
                    error && "ring-1 ring-primary",
                )}
                placeholder={placeholder}
            />
            {error && <p className="text-primary text-[9]px">{error}</p>}
        </div>
    );
};

export default MyTextInput;
