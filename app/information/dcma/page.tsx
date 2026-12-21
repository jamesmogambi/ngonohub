import React from "react";
import DCMA from "./DCMA";

export const metadata = {
    title: "DMCA - NgonoHub",
};
const page = () => {
    return (
        <div>
            <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                DMCA Notice
            </h1>
            <DCMA />
        </div>
    );
};

export default page;
