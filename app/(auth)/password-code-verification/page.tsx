import React from "react";
import PasswordResetCodeForm from "./PasswordResetCodeForm";

const page = () => {
    return (
        <div>
            <div className="bg-purple-darker mt-10 mb-16 mx-auto max-w-xl p-10  grid grid-cols-6 ">
                <div className="md:p-6 md:pl-5 p-0 border-0   border-gray-700 col-span-full ">
                    <PasswordResetCodeForm />
                </div>
            </div>
        </div>
    );
};

export default page;
