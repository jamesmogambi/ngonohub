import React from "react";
import Tags from "./Tags";
import Link from "next/link";
import { navItems } from "@/fixtures/footer";
import { RTA } from "./icons";
import PathAwareSection from "@/app/information/PathAwareSection";
import { getPopularSearchTerms } from "@/server-actions/search.action";
import { DollarSign } from "lucide-react";

const Footer = async () => {
    // get most searched Tags
    const tags = await getPopularSearchTerms(20);

    return (
        <div className="">
            <div className="border-y-[0.2px] border-stone-700 py-8">
                <PathAwareSection />

                {/*TODO: get top search tags and display them here*/}
                <Tags className="mt-10" tags={tags} />
            </div>

            <div className="pt-6 pb-12 flex flex-col md:flex-row justify-center items-center gap-10  text-light">
                {navItems.map((item) => (
                    <Link
                        key={item.id}
                        className="font-normal text-[15px] "
                        href={`/information/${item.path}`}
                    >
                        {item.name}
                    </Link>
                ))}
                <Link
                    href={"/advertising"}
                    className={"font-normal text-[15px] flex items-center gap-2"}
                >
                    <DollarSign className={"size-4"} />
                    <span>Advertising</span>
                </Link>
            </div>

            <div className="flex flex-col items-center md:flex-row gap-8 justify-center">
                <Link
                    target="_blank" // Open in a new tab
                    rel="noopener noreferrer"
                    href={"https://www.rtalabel.org/index.php?content=parents"}
                >
                    <RTA />
                </Link>
                <div className="text-[14px]  text-[#9292a9]">
                    Copyright &copy; 2026 KenyaDesires.com
                </div>
            </div>
        </div>
    );
};

export default Footer;
