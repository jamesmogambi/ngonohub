import React from "react";
import Terms from "./Terms";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service - NgonoHub",
};
const page = () => {
    return (
        <div>
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Terms of Service
            </h1>
            <Terms />
        </div>
    );
};

export default page;
