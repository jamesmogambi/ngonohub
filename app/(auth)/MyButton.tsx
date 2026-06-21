import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";

interface Prop {
    className?: string;
    label?: string;
    type?: "button" | "reset" | "submit";
}
const MyButton = ({ label = "Submit", className, type = "button" }: Prop) => {
    return (
        <Button
            type={type}
            className={cn(
                "w-full font-normal rounded-none cursor-pointer bg-primary text-white",
                className,
            )}
        >
            {label}
        </Button>
    );
};

export default MyButton;
