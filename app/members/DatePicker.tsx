import {cn} from "@/lib/utils";
import React from "react";

interface Props {
    name: string;
    type?: string;
    register: any;
    error?: any;
    isMust?: boolean;
    className?: string;
    label: string;
}

const DatePicker = ({name, register, error, className = "", label}: Props) => {
    return (
        <div>
            <label className="">{label}</label>
            <input
                className={cn(
                    "mt-3 outline-none rounded-none bg-purple-darker w-full py-3.5 p-3 ",
                    error && "ring-1 ring-primary"
                )}
                {...register(name)}
                type="date"
            />
            {error && <p className="text-primary text-[9px] mt-1">{error}</p>}
        </div>
    );
};

export default DatePicker;
