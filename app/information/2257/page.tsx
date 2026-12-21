import React from "react";
import Article from "./Article";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "2257 Statement - NgonoHub",
};
const page = () => {
    return (
        <div>
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                2257 Statement
            </h1>
            <Article />
        </div>
    );
};

export default page;
