import {Metadata} from "next";
import React from "react";
import SupportContactForm from "./SupportContactForm";

export const metadata: Metadata = {
    title: "Support - NgonoHub",
};

const Page = () => {
    return (
        <div className="container mx-auto py-12 ">
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Support
            </h1>
            <SupportContactForm />
        </div>
    );
};

export default Page;
