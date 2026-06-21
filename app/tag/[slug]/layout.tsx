import HeaderSection from "@/app/(videos)/videos/HeaderSection";
import React, { ReactNode } from "react";

interface Prop {
    children: ReactNode;
}
const layout = ({ children }: Prop) => {
    return (
        <div className="min-h-screen">
            <HeaderSection />
            {children}
        </div>
    );
};

export default layout;
