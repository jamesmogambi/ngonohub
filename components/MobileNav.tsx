"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import SearchInput from "./SearchInput";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, X } from "lucide-react";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";
import { MobileLogo } from "./Logo";
import { navItems } from "@/fixtures/sidebar";
import Link from "next/link";
import { useAuth, useClerk } from "@clerk/nextjs";
import LoginForm from "@/app/(auth)/signup/LoginForm";
import { useRouter } from "next/navigation";
import Image from "next/image";

const items = [];
interface Prop {
    className?: string;
}
const MobileNav = ({ className }: Prop) => {
    const [toggle, setToggle] = useState<boolean>(false);
    const router = useRouter();

    const { isSignedIn, sessionId, userId } = useAuth();
    const { user, signOut } = useClerk();

    const userCountry = (user?.publicMetadata as {country?: string})?.country || "KE";

    // handle logout
    const handleLogout = () => {
        signOut();
        router.refresh();
    };
    return (
        <div className={cn("w-full flex items-center gap-4 justify-between", className)}>
            <MobileLogo countryCode={userCountry} />
            <SearchInput />
            <Sheet>
                <SheetTrigger className="p-3 text-white bg-purple-darker">
                    {toggle ? <X className="h-8 w-8" /> : <HamburgerMenuIcon className="h-7 w-7" />}
                </SheetTrigger>
                <SheetContent className=" border-none  outline-none text-white bg-purple-darker">
                    <SheetHeader></SheetHeader>

                    <ul className=" pl-8 space-y-7">
                        {/* SIGN IN */}
                        {!isSignedIn && (
                            <SheetClose asChild>
                                <LoginForm>
                                    <li className="text-base -ml-3.5 -mb-3 font-normal">Sign In</li>
                                </LoginForm>
                            </SheetClose>
                        )}
                        {navItems.map((item, _) => (
                            <li className="text-base font-normal" key={item.id}>
                                <SheetClose asChild>
                                    <Link href={`${item.path}`}>{item.name}</Link>
                                </SheetClose>
                            </li>
                        ))}

                        {isSignedIn && (
                            <li>
                                <SheetClose asChild>
                                    <button
                                        onClick={handleLogout}
                                        className={cn(
                                            "flex flex-row w-full gap-3 cursor-pointer",
                                            toggle
                                                ? "flex-col gap-0 items-center justify-center"
                                                : "flex-row",
                                        )}
                                    >
                                        {/* <LogOut className="text-primary h-5 w-5" /> */}
                                        <span
                                            className={cn(
                                                "font-normal text-base ",
                                                toggle && "text-[13px]",
                                            )}
                                        >
                                            Logout
                                        </span>
                                    </button>
                                </SheetClose>
                            </li>
                        )}
                        {/* language */}
                        <li className="">
                            <DropdownMenu>
                                <DropdownMenuTrigger className="bg-purple-darker hover:outline-none cursor-pointer flex items-center   w-auto  justify-center gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-base font-normal">English</span>
                                        <ChevronDown className="text-primary h-5 w-5 " />
                                    </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    sideOffset={4}
                                    className="bg-purple-darker border-0 outline-0 text-white  rounded-none"
                                >
                                    <SheetClose asChild>
                                        <DropdownMenuItem className="flex cursor-pointer items-center gap-4 focus:text-white focus:bg-purple-darker">
                                            <div className="flex items-center gap-4">
                                                <Image
                                                    height={16}
                                                    width={20}
                                                    src={"/KE.svg"}
                                                    alt="KE"
                                                    priority
                                                />

                                                <p>Kenya</p>
                                            </div>
                                        </DropdownMenuItem>
                                    </SheetClose>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </li>

                        {/* {straight } */}
                        <li className="">
                            <DropdownMenu>
                                <DropdownMenuTrigger className="bg-purple-darker hover:outline-none cursor-pointer flex items-center  w-auto  justify-center gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-base font-normal"> Straight</span>
                                        <ChevronDown className="text-primary h-5 w-5 " />
                                    </div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-purple-darker border-0 outline-0 text-white  rounded-none">
                                    <SheetClose asChild>
                                        <DropdownMenuItem className="flex cursor-pointer items-center gap-4 focus:text-white focus:bg-purple-darker">
                                            <div className="flex items-center gap-4">
                                                <p>Straight</p>
                                            </div>
                                        </DropdownMenuItem>
                                    </SheetClose>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </li>

                        <li className="text-base font-normal">
                            <SheetClose>
                                😎
                                <Link
                                    href="https://theporndude.com/"
                                    target="_blank" // Open in a new tab
                                    rel="noopener noreferrer"
                                >
                                    ThePornDude
                                </Link>
                            </SheetClose>
                        </li>
                    </ul>
                </SheetContent>
            </Sheet>
        </div>
    );
};

export default MobileNav;
