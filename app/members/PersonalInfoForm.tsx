"use client";

import {capitalizeFirstLetter, cn} from "@/lib/utils";
import React, {useEffect, useState, useTransition} from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
import MyTextArea from "./MyTextArea";
import DatePicker from "./DatePicker";
import {Button} from "@/components/ui/button";
import {getUserInfo, saveUserInfo} from "@/server-actions/user.action";
import {toast} from "sonner";
import SuccessToast from "@/components/Toasts/SuccessToast";
import ErrorToast from "@/components/Toasts/ErrorToast";
import {useRouter} from "next/navigation";

interface Prop {
    className?: string;
}

const schema = z.object({
    username: z.string().min(1, "Username is required"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.string().min(1, "Gender is required"),
    country: z.string().min(1, "Country is required"),
    city: z.string().min(1, "City is required"),
    relationship: z.string().min(1, "Relationship is required"),
    sexualOrientation: z.string().min(1, "Sexual orientation is required"),
    website: z.string().optional().or(z.literal("")),
    education: z.string().optional().or(z.literal("")),
    about: z.string().optional().or(z.literal("")),
});

const ALL_COUNTRIES = [
    {code: "AF", name: "Afghanistan"},
    {code: "AL", name: "Albania"},
    {code: "DZ", name: "Algeria"},
    {code: "AD", name: "Andorra"},
    {code: "AO", name: "Angola"},
    {code: "AG", name: "Antigua and Barbuda"},
    {code: "AR", name: "Argentina"},
    {code: "AM", name: "Armenia"},
    {code: "AU", name: "Australia"},
    {code: "AT", name: "Austria"},
    {code: "AZ", name: "Azerbaijan"},
    {code: "BS", name: "Bahamas"},
    {code: "BH", name: "Bahrain"},
    {code: "BD", name: "Bangladesh"},
    {code: "BB", name: "Barbados"},
    {code: "BY", name: "Belarus"},
    {code: "BE", name: "Belgium"},
    {code: "BZ", name: "Belize"},
    {code: "BJ", name: "Benin"},
    {code: "BT", name: "Bhutan"},
    {code: "BO", name: "Bolivia"},
    {code: "BA", name: "Bosnia and Herzegovina"},
    {code: "BW", name: "Botswana"},
    {code: "BR", name: "Brazil"},
    {code: "BN", name: "Brunei"},
    {code: "BG", name: "Bulgaria"},
    {code: "BF", name: "Burkina Faso"},
    {code: "BI", name: "Burundi"},
    {code: "CV", name: "Cabo Verde"},
    {code: "KH", name: "Cambodia"},
    {code: "CM", name: "Cameroon"},
    {code: "CA", name: "Canada"},
    {code: "CF", name: "Central African Republic"},
    {code: "TD", name: "Chad"},
    {code: "CL", name: "Chile"},
    {code: "CN", name: "China"},
    {code: "CO", name: "Colombia"},
    {code: "KM", name: "Comoros"},
    {code: "CG", name: "Congo"},
    {code: "CD", name: "Congo, Democratic Republic of the"},
    {code: "CR", name: "Costa Rica"},
    {code: "CI", name: "Côte d'Ivoire"},
    {code: "HR", name: "Croatia"},
    {code: "CU", name: "Cuba"},
    {code: "CY", name: "Cyprus"},
    {code: "CZ", name: "Czechia"},
    {code: "DK", name: "Denmark"},
    {code: "DJ", name: "Djibouti"},
    {code: "DM", name: "Dominica"},
    {code: "DO", name: "Dominican Republic"},
    {code: "EC", name: "Ecuador"},
    {code: "EG", name: "Egypt"},
    {code: "SV", name: "El Salvador"},
    {code: "GQ", name: "Equatorial Guinea"},
    {code: "ER", name: "Eritrea"},
    {code: "EE", name: "Estonia"},
    {code: "SZ", name: "Eswatini"},
    {code: "ET", name: "Ethiopia"},
    {code: "FJ", name: "Fiji"},
    {code: "FI", name: "Finland"},
    {code: "FR", name: "France"},
    {code: "GA", name: "Gabon"},
    {code: "GM", name: "Gambia"},
    {code: "GE", name: "Georgia"},
    {code: "DE", name: "Germany"},
    {code: "GH", name: "Ghana"},
    {code: "GR", name: "Greece"},
    {code: "GD", name: "Grenada"},
    {code: "GT", name: "Guatemala"},
    {code: "GN", name: "Guinea"},
    {code: "GW", name: "Guinea-Bissau"},
    {code: "GY", name: "Guyana"},
    {code: "HT", name: "Haiti"},
    {code: "HN", name: "Honduras"},
    {code: "HU", name: "Hungary"},
    {code: "IS", name: "Iceland"},
    {code: "IN", name: "India"},
    {code: "ID", name: "Indonesia"},
    {code: "IR", name: "Iran"},
    {code: "IQ", name: "Iraq"},
    {code: "IE", name: "Ireland"},
    {code: "IL", name: "Israel"},
    {code: "IT", name: "Italy"},
    {code: "JM", name: "Jamaica"},
    {code: "JP", name: "Japan"},
    {code: "JO", name: "Jordan"},
    {code: "KZ", name: "Kazakhstan"},
    {code: "KE", name: "Kenya"},
    {code: "KI", name: "Kiribati"},
    {code: "KP", name: "Korea, North"},
    {code: "KR", name: "Korea, South"},
    {code: "KW", name: "Kuwait"},
    {code: "KG", name: "Kyrgyzstan"},
    {code: "LA", name: "Laos"},
    {code: "LV", name: "Latvia"},
    {code: "LB", name: "Lebanon"},
    {code: "LS", name: "Lesotho"},
    {code: "LR", name: "Liberia"},
    {code: "LY", name: "Libya"},
    {code: "LI", name: "Liechtenstein"},
    {code: "LT", name: "Lithuania"},
    {code: "LU", name: "Luxembourg"},
    {code: "MG", name: "Madagascar"},
    {code: "MW", name: "Malawi"},
    {code: "MY", name: "Malaysia"},
    {code: "MV", name: "Maldives"},
    {code: "ML", name: "Mali"},
    {code: "MT", name: "Malta"},
    {code: "MH", name: "Marshall Islands"},
    {code: "MR", name: "Mauritania"},
    {code: "MU", name: "Mauritius"},
    {code: "MX", name: "Mexico"},
    {code: "FM", name: "Micronesia"},
    {code: "MD", name: "Moldova"},
    {code: "MC", name: "Monaco"},
    {code: "MN", name: "Mongolia"},
    {code: "ME", name: "Montenegro"},
    {code: "MA", name: "Morocco"},
    {code: "MZ", name: "Mozambique"},
    {code: "MM", name: "Myanmar"},
    {code: "NA", name: "Namibia"},
    {code: "NR", name: "Nauru"},
    {code: "NP", name: "Nepal"},
    {code: "NL", name: "Netherlands"},
    {code: "NZ", name: "New Zealand"},
    {code: "NI", name: "Nicaragua"},
    {code: "NE", name: "Niger"},
    {code: "NG", name: "Nigeria"},
    {code: "MK", name: "North Macedonia"},
    {code: "NO", name: "Norway"},
    {code: "OM", name: "Oman"},
    {code: "PK", name: "Pakistan"},
    {code: "PW", name: "Palau"},
    {code: "PA", name: "Panama"},
    {code: "PG", name: "Papua New Guinea"},
    {code: "PY", name: "Paraguay"},
    {code: "PE", name: "Peru"},
    {code: "PH", name: "Philippines"},
    {code: "PL", name: "Poland"},
    {code: "PT", name: "Portugal"},
    {code: "QA", name: "Qatar"},
    {code: "RO", name: "Romania"},
    {code: "RU", name: "Russia"},
    {code: "RW", name: "Rwanda"},
    {code: "KN", name: "Saint Kitts and Nevis"},
    {code: "LC", name: "Saint Lucia"},
    {code: "VC", name: "Saint Vincent and the Grenadines"},
    {code: "WS", name: "Samoa"},
    {code: "SM", name: "San Marino"},
    {code: "ST", name: "Sao Tome and Principe"},
    {code: "SA", name: "Saudi Arabia"},
    {code: "SN", name: "Senegal"},
    {code: "RS", name: "Serbia"},
    {code: "SC", name: "Seychelles"},
    {code: "SL", name: "Sierra Leone"},
    {code: "SG", name: "Singapore"},
    {code: "SK", name: "Slovakia"},
    {code: "SI", name: "Slovenia"},
    {code: "SB", name: "Solomon Islands"},
    {code: "SO", name: "Somalia"},
    {code: "ZA", name: "South Africa"},
    {code: "SS", name: "South Sudan"},
    {code: "ES", name: "Spain"},
    {code: "LK", name: "Sri Lanka"},
    {code: "SD", name: "Sudan"},
    {code: "SR", name: "Suriname"},
    {code: "SE", name: "Sweden"},
    {code: "CH", name: "Switzerland"},
    {code: "SY", name: "Syria"},
    {code: "TW", name: "Taiwan"},
    {code: "TJ", name: "Tajikistan"},
    {code: "TZ", name: "Tanzania"},
    {code: "TH", name: "Thailand"},
    {code: "TL", name: "Timor-Leste"},
    {code: "TG", name: "Togo"},
    {code: "TO", name: "Tonga"},
    {code: "TT", name: "Trinidad and Tobago"},
    {code: "TN", name: "Tunisia"},
    {code: "TR", name: "Turkey"},
    {code: "TM", name: "Turkmenistan"},
    {code: "TV", name: "Tuvalu"},
    {code: "UG", name: "Uganda"},
    {code: "UA", name: "Ukraine"},
    {code: "AE", name: "United Arab Emirates"},
    {code: "GB", name: "United Kingdom"},
    {code: "US", name: "United States"},
    {code: "UY", name: "Uruguay"},
    {code: "UZ", name: "Uzbekistan"},
    {code: "VU", name: "Vanuatu"},
    {code: "VE", name: "Venezuela"},
    {code: "VN", name: "Vietnam"},
    {code: "YE", name: "Yemen"},
    {code: "ZM", name: "Zambia"},
    {code: "ZW", name: "Zimbabwe"},
];

type CountryOption = {code: string; name: string};

type FormData = z.infer<typeof schema>;

const PersonalInfoForm = ({className}: Prop) => {
    const [loading, setLoading] = useState(true);
    const [isPending, startTransition] = useTransition();
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
        reset,
        setValue,
        watch,
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();

    // Watch values for select inputs
    const genderValue = watch("gender");
    const countryValue = watch("country");
    const relationshipValue = watch("relationship");
    const sexualOrientationValue = watch("sexualOrientation");

    // Fetch user data on mount
    useEffect(() => {
        const fetchUser = async () => {
            const user = await getUserInfo();
            if (user && !Array.isArray(user)) {
                const formattedUser = {
                    username: user.username || "",
                    dateOfBirth: user.dateOfBirth
                        ? new Date(user.dateOfBirth).toISOString().split("T")[0]
                        : "",
                    gender: user.gender || "",
                    country: user.country || "",
                    city: user.city || "",
                    relationship: user.relationship || "",
                    sexualOrientation: user.sexualOrientation || "",
                    website: user.website || "",
                    education: user.education || "",
                    about: user.about || "",
                };
                reset(formattedUser);

                // Prepopulate select values
                setValue("gender", user.gender || "");
                setValue("country", user.country || "");
                setValue("relationship", user.relationship || "");
                setValue("sexualOrientation", user.sexualOrientation || "");
            } else {
                console.error("Unexpected user data format", user);
            }
            setLoading(false);
        };
        fetchUser();
    }, [reset, setValue]);

    const handleSelectChange = (value: any, name: keyof FormData) => {
        setValue(name, value);
    };

    // Save user data to the database
    const onSubmit = (data: FormData) => {
        startTransition(async () => {
            try {
                // Save user info in the database
                await saveUserInfo(data);
                router.refresh();
                toast.custom(() => <SuccessToast message="Profile updated successfully!"/>);

                // Scroll user to the top after successful update
                window.scrollTo({top: 0, behavior: "smooth"});
            } catch (error) {
                console.error("Error saving profile", error);
                toast.custom(() => <ErrorToast message="Failed to save profile!"/>);
            }
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={cn("", className)}>
            <h2 className="">Personal Information</h2>

            <div className="space-y-6 mt-4">
                <TextInput
                    label="Username"
                    name="username"
                    register={register}
                    error={errors.username?.message}
                />

                {/* // date picker */}
                <DatePicker
                    label="Date of birth"
                    name="dateOfBirth"
                    register={register}
                    error={errors.dateOfBirth?.message}
                />

                <SelectInput
                    label="Gender"
                    name="gender"
                    register={register}
                    options={["MAN", "FEMALE", "SHEMALE"]}
                    onChange={handleSelectChange}
                    value={genderValue}
                    error={errors.gender?.message}
                />

                <SelectInput
                    label="Country"
                    name="country"
                    register={register}
                    options={ALL_COUNTRIES}
                    optionLabel="name"
                    optionValue="code"
                    onChange={handleSelectChange}
                    value={countryValue}
                    error={errors.country?.message}
                />
                <TextInput
                    label="City"
                    name="city"
                    register={register}
                    error={errors.city?.message}
                />

                <SelectInput
                    label="Relationship"
                    name="relationship"
                    register={register}
                    options={["SINGLE", "OPEN", "MARRIED"]}
                    onChange={handleSelectChange}
                    value={relationshipValue}
                    error={errors.relationship?.message}
                />

                <SelectInput
                    label="Sexual Orientation"
                    name="sexualOrientation"
                    register={register}
                    options={["NOT SURE", "HETERO", "GAY", "LESBIAN", "BISEXUAL"]}
                    onChange={handleSelectChange}
                    value={sexualOrientationValue}
                    error={errors.sexualOrientation?.message}
                />

                <TextInput
                    label="Website"
                    name="website"
                    register={register}
                    error={errors.website?.message}
                />
                <TextInput
                    label="Education"
                    name="education"
                    register={register}
                    error={errors.education?.message}
                />
                <MyTextArea
                    label="About Me"
                    register={register}
                    error={errors.about?.message}
                    name="about"
                />
            </div>
            <Button
                type="submit"
                disabled={isPending}
                className="bg-primary rounded-none p-5  px-10 my-6 text-white"
            >
                {isPending ? "Saving..." : "Save"}
            </Button>
        </form>
    );
};

export default PersonalInfoForm;
