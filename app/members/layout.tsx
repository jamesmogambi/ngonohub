import React from "react";
import ProfileHeader from "./ProfileHeader";
import TabMenu from "./TabMenu";

interface Prop {
    children: React.ReactNode;
}
const layout = ({ children }: Prop) => {
    return (
        <>
            <div>
                <ProfileHeader />
                <div className="my-6   w-full border-stone-700 pb-4">
                    <TabMenu />
                </div>
            </div>

            <div>{children}</div>
        </>
    );
};

export default layout;
