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
const DatePicker = ({ name, register, error, className = "", label }: Props) => {
    return (
        <div>
            <label className="">{label}</label>
            <input
                className="mt-3 outline-none rounded-none bg-purple-darker w-full py-3.5 p-3 "
                {...register(name)}
                type="date"
            />
        </div>
    );
};

export default DatePicker;
