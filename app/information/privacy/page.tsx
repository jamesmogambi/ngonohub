import { Metadata } from "next";
import React from "react";
import PrivacyPolicy from "./PrivacyPolicy";

export const metadata: Metadata = {
    title: "Information",
};
const page = () => {
    return (
        <div>
            <PrivacyPolicy />
        </div>
    );
};

export default page;
