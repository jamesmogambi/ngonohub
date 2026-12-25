import {Button} from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {cn} from "@/lib/utils";
import {ChevronDown, X} from "lucide-react";
import React, {useState} from "react";

interface Option {
    [key: string]: string | number | boolean;
}

interface Props {
    name: string;
    type?: string;
    register: any;
    error?: any;
    isMust?: boolean;
    className?: string;
    label: string;
    options: string[] | Option[];
    placeholder?: string;
    onChange: (value: any, name: any) => void;
    value?: any;
    defaultValue?: any;
    inputClass?: string;
    optionLabel?: keyof Option;
    optionValue?: keyof Option;
}

const SelectInput = ({
    name,
    type = "text",
    register,
    error,
    isMust = false,
    className = "",
    options,
    label,
    placeholder = "- Select -",
    onChange,
    value,
    defaultValue,
    inputClass,
    optionLabel,
    optionValue,
}: Props) => {
    const getOptionLabel = (opt: string | Option): string => {
        if (typeof opt === "string") return opt;
        return String(opt[optionLabel || "name"]);
    };

    const getOptionValue = (opt: string | Option): string => {
        if (typeof opt === "string") return opt;
        return String(opt[optionValue || "name"]);
    };

    return (
        <div className={cn("", className)}>
            <label className="mb-3">{label}</label>

            <Select
                defaultValue={defaultValue}
                value={value}
                onValueChange={(val) => onChange(val, name)}
            >
                <SelectTrigger
                    className={cn(
                        "mt-3 py-6 w-full outline-none rounded-none border-0  bg-purple-darker",
                        inputClass,
                        error && "ring-1 ring-primary"
                    )}
                >
                    <SelectValue placeholder={placeholder}/>
                </SelectTrigger>
                <SelectContent className="rounded-none outline-none border-0 text-white bg-purple-darker ">
                    <SelectGroup>
                        <SelectLabel>Select</SelectLabel>

                        {options.map((opt) => {
                            const labelVal = getOptionLabel(opt);
                            const valueVal = getOptionValue(opt);
                            return (
                                <SelectItem
                                    key={valueVal}
                                    className="rounded-none focus:text-white focus:bg-purple-dark"
                                    value={valueVal}
                                >
                                    {labelVal}
                                </SelectItem>
                            );
                        })}
                    </SelectGroup>
                </SelectContent>
            </Select>
            {error && <p className="text-primary text-[9px] mt-1">{error}</p>}
        </div>
    );
};

export default SelectInput;
