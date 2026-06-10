import { cn } from "@/lib/utils";
import { AlertOctagon } from "lucide-react";
import React from "react";

interface Prop {
    className?: string;
    title?: string;
}
const EmptyList = ({ className, title = "There is no data in this list." }: Prop) => {
    return (
        <div
            className={cn("w-full flex  min-h-[50vh] py-10 items-center justify-center", className)}
        >
            <div className="inline-flex flex-col items-center gap2">
                <AlertOctagon className="text-primary h-14 w-14" />
                <p className="text-base">{title}</p>
            </div>
        </div>
    );
};

export default EmptyList;
