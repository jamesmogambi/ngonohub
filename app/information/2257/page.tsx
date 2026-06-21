import React from "react";
import Article from "./Article";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Information",
};
const page = () => {
    return (
        <div>
            <Article />
        </div>
    );
};

export default page;
