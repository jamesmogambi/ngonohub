"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import { navItems } from "@/fixtures/sidebar";
import SideBarItem from "./SideBarItem";
import { AlignJustify, LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

interface Prop {
    className?: string;
}

const SidaBar = ({ className }: Prop) => {
    const [screenHeight, setScreenHeight] = useState(0);

    const [toggle, setToggle] = useState(false);
    const { signOut } = useClerk();
    const { isSignedIn, sessionId, userId } = useAuth();
    const router = useRouter();

    // Update screen height when the component mounts or when the window resizes
    useEffect(() => {
        // Function to update screen height
        const updateHeight = () => {
            setScreenHeight(window.innerHeight);

            console.log("height", window.innerHeight);
        };

        // Set the initial height when the component mounts
        updateHeight();

        // Add event listener to update height on window resize
        window.addEventListener("resize", updateHeight);

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener("resize", updateHeight);
        };
    }, []);

    // handle logout
    const handleLogout = () => {
        signOut();
        router.refresh();
    };

    const nav = navItems.map((item, o) => {
        if (item.name === "Watch Later") {
            return {
                ...item,
                path: isSignedIn ? `/members/${userId}?tab=watch-later` : "#",
            };
        }
        if (item.name === "Watch history") {
            return {
                ...item,
                path: isSignedIn ? `/members/${userId}?tab=watch-history` : "#",
            };
        }
        return item;
    });

    const filteredNav = nav.filter((item) => {
        if (item.name === "Watch history" && !isSignedIn) return true;
        if (item.name === "Watch Later" && !isSignedIn) return true;
        return true;
    });

    return (
        <nav
            className={cn(
                "h-full  hidden bg-purple-darker md:block w-56 ",
                toggle && "w-auto",
                className,
            )}
        >
            <ScrollArea
                type="always"
                className={cn("h-full p-6", toggle && " w-auto px-2", className)}
                //   style={{ height: 600 }} // Dynamically set the height
            >
                {/* menu item */}
                <div
                    className={cn(
                        "w-full flex justify-start  my-6 mb-12",
                        toggle && "justify-center",
                    )}
                >
                    <div onClick={() => setToggle((toggle) => !toggle)} className="cursor-pointer ">
                        <AlignJustify className="size-6" />
                    </div>
                </div>
                <div>
                    <ul className="space-y-8">
                        {/* {nav.map((item) => (
              <li key={item.id}>
                <SideBarItem navItem={item} toggle={toggle} />
              </li>
            ))}  */}
                        {filteredNav.map((item) => {
                            return (
                                <li key={item.id}>
                                    <SideBarItem navItem={item} toggle={toggle} />
                                </li>
                            );
                        })}

                        {isSignedIn && (
                            <button
                                onClick={handleLogout}
                                className={cn(
                                    "flex flex-row w-full gap-3 cursor-pointer",
                                    toggle
                                        ? "flex-col gap-0 items-center justify-center"
                                        : "flex-row",
                                )}
                            >
                                <LogOut className="text-primary h-5 w-5" />
                                <p className={cn("font-light  ", toggle && "text-[13px]")}>
                                    Logout
                                </p>
                            </button>
                        )}

                        <Link
                            className={cn(
                                "flex flex-row w-full gap-3",
                                toggle ? "flex-col gap-0 items-center justify-center" : "flex-row",
                            )}
                            href="https://theporndude.com/"
                            target="_blank" // Open in a new tab
                            rel="noopener noreferrer"
                        >
                            😎
                            <p className="font-light ">ThePornDude</p>
                        </Link>
                    </ul>
                </div>

                {/* <ScrollBar orientation="vertical" className="border-r w-1 " /> */}
            </ScrollArea>
        </nav>
    );
};

export default SidaBar;
