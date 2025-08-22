import React from "react";
import Tags from "./Tags";
import { tags } from "@/fixtures/tags";
import Link from "next/link";
import { navItems } from "@/fixtures/footer";
import { RTA } from "./icons";
import { getTopSearchTags } from "@/actions/search";

const Footer = async () => {
  // get mosts searched Tags
  const tags: any = await getTopSearchTags();
  console.log("moset serached tags from fooetr", tags);

  return (
    <div className="">
      <div className="border-y-[0.2px] border-stone-700 py-8">
        <p className="text-[14px] text-light ">
          Exclusive new porn videos and best sex movies available absolutely for
          free. Every minute new porn video for download and streaming.
          NaiPorn.Com! On NaiPorn.com latest porn videos are constantly
          appearing. Come to us every day and watch porn videos with an age
          limit of 18+. Here you can find not only naked tits and caps of girls.
          Here women boldly take the members of strangers in front of the camera
          in their mouths and suck them off with gusto until they feel a
          powerful erection of men. Then the actresses give themselves to the
          men in all the cracks. If the ladies have more than one partner, they
          continue to suck while they are being fucked. Sometimes girls
          participate in orgies, and guys simultaneously plug all the holes of
          libertines with phalluses, and then the whole crowd ends up on the
          naked bodies of perverts. Just get comfortable, spread your legs or
          dump your dick, and start watching.
        </p>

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
      </div>

      <div className="flex flex-col items-center md:flex-row gap-8 justify-center">
        <Link href={"https://www.rtalabel.org/index.php?content=parents"}>
          <RTA />
        </Link>
        <div className="text-[14px]  text-[#9292a9]">
          Copyright &copy; 2025 InPorn.com
        </div>
      </div>
    </div>
  );
};

export default Footer;
