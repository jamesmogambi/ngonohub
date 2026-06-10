import React from "react";
import PersonalInfoForm from "./PersonalInfoForm";
import ChangePasswordForm from "./ChangePasswordForm";

const Edit = () => {
    return (
        <div className="flex w-full gap-8">
            <PersonalInfoForm className="basis-full lg:basis-1/2 " />
            <ChangePasswordForm className="basis-full hidden lg:block lg:basis-1/2 " />
        </div>
    );
};

export default Edit;
