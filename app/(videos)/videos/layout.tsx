import React from "react";
import HeaderSection from "./HeaderSection";

const layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen ">
            <HeaderSection />
            {children}
        </div>
    );
};

export default layout;
