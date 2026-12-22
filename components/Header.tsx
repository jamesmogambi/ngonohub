"use client";
import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { ChevronDown, User } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ValueNoneIcon } from "@radix-ui/react-icons";
import SearchInput from "./SearchInput";
import MobileNav from "./MobileNav";
import LoginForm from "@/app/(auth)/signup/LoginForm";
import Link from "next/link";
import { useAuth, useClerk, useUser } from "@clerk/nextjs";
import { useDialogStore } from "@/store/useDialogStore";
import { capitalizeFirstLetter, getFirstLetterUppercase } from "@/lib/utils";
import CountryFlag from "react-country-flag";
import { saveUserInfo } from "@/server-actions/user.action";

export const dropDownItems = [
    {
        name: "Favorites",
        path: "favourite_videos?page=1",
        value: "favorites",
    },
    {
        name: "Watch later",
        path: "watch_later_videos?page=1",
        value: "watch-later",
    },
    {
        name: "Watch history",
        path: "history?page=1",
        value: "watch-history",
    },
    {
        name: "Playlists",
        path: "playlists",
        value: "playlists",
    },
    {
        name: "Friends",
        path: "friends?page=1",
        value: "friends",
    },
    {
        name: "Edit",
        path: "edit",
        value: "edit",
    },
    {
        name: "Info",
        path: "info",
        value: "info",
    },
];

const countries = [
    { code: "KE", name: "Kenya" },
    { code: "TZ", name: "Tanzania" },
    { code: "UG", name: "Uganda" },
    { code: "RW", name: "Rwanda" },
    { code: "BI", name: "Burundi" },
    { code: "SS", name: "South Sudan" },
    { code: "ET", name: "Ethiopia" },
    { code: "SO", name: "Somalia" },
    { code: "DJ", name: "Djibouti" },
    { code: "ER", name: "Eritrea" },
    { code: "ZA", name: "South Africa" },
    { code: "BR", name: "Brazil" },
    { code: "IN", name: "India" },
    { code: "US", name: "USA" },
];

const Header = () => {
    const [selectedCountry, setSelectedCountry] = useState<string>("KE");

    const { isSignedIn, sessionId, userId } = useAuth();
    const { user } = useClerk();

    const { openDialog } = useDialogStore();

    const [countryLoading, setCountryLoading] = useState(false);

    useEffect(() => {
        const stored = (user?.publicMetadata as { country?: string })?.country;
        if (stored) setSelectedCountry(stored);
    }, [user]);

    const handleCountrySelect = async (code: string) => {
        setSelectedCountry(code);
        setCountryLoading(true);
        try {
            if (userId) {
                await saveUserInfo({ country: code } as any);
            }
        } catch (err) {
            console.error("Error saving country:", err);
        } finally {
            setCountryLoading(false);
        }
    };

    return (
        <>
            <header className="w-full hidden lg:flex items-center justify-between">
                <Logo />

                <div className="flex items-center gap-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="bg-purple-darker hover:outline-none cursor-pointer flex items-center  h-[48px] w-auto px-3 justify-center gap-2">
                            <div className="flex items-center gap-1">
                                <CountryFlag
                                    countryCode={selectedCountry}
                                    svg
                                    style={{ width: "20px", height: "16px" }}
                                />
                                <ChevronDown className="text-primary h-3 w-3 " />
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-purple-darker border-0 outline-0 text-white py-4 rounded-none">
                            {countries.map((country) => (
                        <DropdownMenuItem
                            key={country.code}
                            className={`flex cursor-pointer items-center gap-4 focus:text-white focus:bg-purple-darker ${
                                selectedCountry === country.code ? "bg-purple-dark" : ""
                            }`}
                            onClick={() => handleCountrySelect(country.code)}
                        >
                            <div className="flex items-center gap-4">
                                <CountryFlag
                                    countryCode={country.code}
                                    svg
                                    style={{ width: "20px", height: "16px" }}
                                />
                                <span>{country.name}</span>
                            </div>
                        </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <div className="bg-purple-darker hover:bg-primary hover:text-white cursor-pointer flex items-center  h-[48px] w-[48px] justify-center gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="size-5"
                        >
                            <path
                                fillRule="evenodd"
                                d="M6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H6Zm1.5 1.5a.75.75 0 0 0-.75.75V16.5a.75.75 0 0 0 1.085.67L12 15.089l4.165 2.083a.75.75 0 0 0 1.085-.671V5.25a.75.75 0 0 0-.75-.75h-9Z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>

                    <DropdownMenu>
                        <DropdownMenuTrigger className="bg-purple-darker hover:outline-none cursor-pointer flex items-center  h-[48px] w-auto px-3 justify-center gap-2">
                            <ValueNoneIcon className="h-5 w-5" />
                            <ChevronDown className="text-primary h-3 w-3 " />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="bg-purple-darker border-0 outline-0 text-white py-4 rounded-none">
                            {/* <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator /> */}
                            <DropdownMenuItem className="flex items-center gap-4 focus:text-white focus:bg-purple-darker">
                                <ValueNoneIcon className="h-8 w-8 text-white" />
                                <span className=" ">Straight</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <SearchInput />

                    {isSignedIn ? (
                        <div>
                            <DropdownMenu>
                                <DropdownMenuTrigger className="outline-none cursor-pointer">
                                    {/* <ValueNoneIcon className="h-5 w-5" />
              <ChevronDown className="text-primary h-3 w-3 " /> */}

                                    <div className="bg-purple-darker flex p-0.5  ">
                                        <div className="text-primary text-xl uppercase bg-purple-dark px-6 font-semibold p-3">
                                            {getFirstLetterUppercase(user?.username || "u")}
                                        </div>
                                        <div className="flex items-center text-base gap-2  px-6">
                                            {capitalizeFirstLetter(user?.username || "")}
                                            <ChevronDown className="text-primary h-5 w-5" />
                                        </div>
                                    </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-purple-darker space-y-2 border-0 outline-0 text-white py-4 rounded-none">
                                    {/* <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator /> */}

                                    {dropDownItems.map((item, i) => (
                                        <DropdownMenuItem
                                            key={i}
                                            className="flex px-5 items-center gap-4 focus:text-white focus:bg-purple-darker"
                                        >
                                            <Link
                                                className="text-[15px]"
                                                href={`/members/${userId}?tab=${item.value}`}
                                            >
                                                {item.name}
                                            </Link>
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : (
                        // <LoginForm />
                        <LoginForm>
                            <div className="bg-purple-darker cursor-pointer hover:bg-primary hover:text-white flex items-center  h-[48px] w-[48px] justify-center gap-2">
                                <User className="" />
                            </div>
                        </LoginForm>
                    )}
                </div>
            </header>
            <MobileNav className="flex lg:hidden" />
        </>
    );
};

export default Header;
