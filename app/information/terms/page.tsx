import React from "react";
import Terms from "./Terms";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Information",
};
const page = () => {
    return (
        <div>
            <Terms />
        </div>
    );
};

export default page;
