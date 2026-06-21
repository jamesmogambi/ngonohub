import { Heart, MessageCircle } from "lucide-react";
import React from "react";
import SignUpForm from "../SignUpForm";

const page = () => {
    return (
        <div>
            <div className="bg-purple-darker mt-10 mb-16 mx-auto max-w-3xl p-10  grid grid-cols-12 ">
                <div className="md:p-6 md:pl-5 p-0 border-0 md:border-r-[0.1px] md:pr-14 border-gray-700 col-span-full md:col-span-6">
                    <SignUpForm />
                </div>

                <div className="p-8 hidden md:flex  items-center  border-green-500 col-span-6">
                    <ul className="space-y-6">
                        <li className="flex items-center gap-4">
                            <Heart className="text-primary" />
                            <span className="text-[15px]">Add To Favorites</span>
                        </li>

                        <li className="flex items-center gap-4">
                            <MessageCircle className="text-primary" />
                            <span className="text-[15px]">Post Comments</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default page;
