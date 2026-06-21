import {Metadata} from "next";
import React from "react";
import SupportContactForm from "./SupportContactForm";

export const metadata: Metadata = {
    title: "Support",
};

const Page = () => {
    return (
        <div className="container mx-auto py-12 ">
            <SupportContactForm/>
        </div>
    );
};

export default Page;
