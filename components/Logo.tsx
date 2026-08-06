import Link from "next/link";
import React from "react";

const countryNames: Record<string, string> = {
    KE: "Kenya",
    TZ: "Tanzania",
    UG: "Uganda",
    RW: "Rwanda",
    BI: "Burundi",
    SS: "South Sudan",
    ET: "Ethiopia",
    SO: "Somalia",
    DJ: "Djibouti",
    ER: "Eritrea",
    ZA: "South Africa",
    BR: "Brazil",
    IN: "India",
    US: "USA",
};

export const MobileLogo = ({ countryCode = "KE" }: { countryCode?: string }) => {
    const countryName = countryNames[countryCode] || "Kenya";
    return (
        <Link href={"/"}>
            <div className="flex uppercase tracking-wider">
                <div className="text-primary font-extrabold px-2 text-lg p-2 border-4 border-primary bg-transparent">
                    xxx
                </div>
                <div className="text-white pl-0.5 border-l-0 p-2 border-4 border-white bg-transparent">
                    <span className="font-bold text-lg">{countryName}</span>
                </div>
            </div>
        </Link>
    );
};

const Logo = ({ countryCode = "KE" }: { countryCode?: string }) => {
    const countryName = countryNames[countryCode] || "Kenya";
    return (
        <div>
            <div className="flex md:hidden">
                <MobileLogo countryCode={countryCode} />
            </div>
            <Link href="/" className="md:flex tracking-tight uppercase text-lg hidden">
                <div className="text-primary border-r-0 pr-0.5 p-2 border-4 border-primary bg-transparent">
                    <span className="font-extrabold text-lg">xxx</span>
                </div>
                <div className="text-white pl-0.5 border-l-0 p-2 border-4 border-white bg-transparent">
                    <span className="font-bold text-lg">{countryName}</span>
                </div>
            </Link>
        </div>
    );
};

export default Logo;
