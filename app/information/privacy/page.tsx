import { Metadata } from "next";
import React from "react";
import PrivacyPolicy from "./PrivacyPolicy";

export const metadata: Metadata = {
    title: "Privacy Policy - NgonoHub",
};
const page = () => {
    return (
        <div>
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Privacy Policy
            </h1>
            <PrivacyPolicy />
        </div>
    );
};

export default page;
