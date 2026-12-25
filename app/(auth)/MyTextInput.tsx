import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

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
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    return (
        <div className={cn("", className)}>
            <div className="relative">
                <Input
                    type={isPassword && showPassword ? "text" : type}
                    {...register(name)}
                    className={cn(
                        "w-full placeholder-white text-light rounded-none bg-purple-dark text-center  focus-visible:ring-0 border-0    underline-offset-4  shadow-none  p-2 py-6",
                        isPassword && "pr-12",
                        error && "ring-1 ring-primary",
                    )}
                    placeholder={placeholder}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((previous) => !previous)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white focus:outline-none"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        aria-pressed={showPassword}
                    >
                        {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                    </button>
                )}
            </div>
            {error && <p className="text-primary text-[9]px">{error}</p>}
        </div>
    );
};

export default MyTextInput;
