"use client";
import SearchInput from "@/components/SearchInput";
import React, { use } from "react";
import MySearchInput from "./MySearchInput";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import Link from "next/link";
import { formatSlugToTitle } from "@/lib/utils";

interface Prop {
    children?: React.ReactNode;
}

const layout = ({ children }: Prop) => {
    const path = usePathname();
    const segments = path.split("/");
    const category = segments[2]; // "blowjob"

    //  const router = useRouter();
    //  const { slug } = router.query;

    console.log("category path", path);
    return (
        <div className="py-4">
            <div className="space-y-5">
                <div className="flex items-center gap-3">
                    <h1 className="">Porn Categories</h1>
                    {category && (
                        <Link
                            href="/categories"
                            className="text-sm flex items-center gap-2  ml-5 p-2 px-4 bg-purple-darker capitalize"
                        >
                            <span>{formatSlugToTitle(category)}</span>
                            <X className="text-primary h-6 w-6" />
                        </Link>
                    )}
                </div>
                {/* {path === "/categories" ? (
          <h1>Porn Video Categories</h1>
        ) : (
          <h1>Porn Videos</h1>
        )} */}

                <MySearchInput />
            </div>
            {children}
        </div>
    );
};

export default layout;
