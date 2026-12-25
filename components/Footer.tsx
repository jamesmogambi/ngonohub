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
                    href={"https://t.me/ngonohub_official"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={"font-normal text-[15px] flex items-center gap-2"}
                >
                    <span>Telegram Channel</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M3 10v4h4l11 5V5L7 10H3z" />
                        <path d="M7 14l2 6h3l-2-5" />
                        <path d="M21 10v4" />
                    </svg>
                </Link>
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
                <div className="text-[14px]  text-[#9292a9]">Copyright &copy; 2027 NgonoHub</div>
            </div>
        </div>
    );
};

export default Footer;
