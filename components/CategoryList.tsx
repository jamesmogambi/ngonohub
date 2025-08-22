// import { cn, convertToHyphenated } from "@/lib/utils";
// import Link from "next/link";
// import React from "react";
// import { ScrollArea, ScrollBar } from "./ui/scroll-area";
// import { fetchCategories } from "@/actions/categories";
// // import { ScrollAreaThumb } from "@radix-ui/react-scroll-area";

// interface Prop {
//   className?: string;
// }
// const CategoryList = async ({ className }: Prop) => {
//   const categories: any = await fetchCategories();
//   return (
//     <ScrollArea
//       className={cn(" pr-6  mx-auto w-full scroll-smooth ", className)}
//     >
//       <div className="flex shadow-lg mx-auto  items-center gap-2.5 w-full">
//         <Link
//           className="inline-flex shadow-lg hover:bg-primary hover:text-white text-light items-center gap-2 bg-purple-darker px-4 p-2"
//           href={`https://stripchat.com/`}
//           target="_blank" // Open in a new tab
//           rel="noopener noreferrer" // Security best practice
//         >
//           <span className="relative flex size-3">
//             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-200 opacity-75"></span>
//             <span className="relative inline-flex size-3 rounded-full bg-green-300"></span>
//           </span>

//           <span className="uppercase text-nowrap text-[13px]">live sex</span>
//         </Link>

//         <Link
//           className="inline-flex text-nowrap font-medium text-primary hover:text-white  hover:bg-primary  items-center gap-2 bg-purple-darker px-4 p-2"
//           href="/categories"
//         >
//           View All
//         </Link>

//         {categories?.map((item: Category, d: Number) => (
//           <Link
//             href={`/categories/${convertToHyphenated(
//               item.name
//             )}/latest-updates?page=1`}
//             key={item + `${d}`}
//             className="inline-flex text-nowrap font-normal text-light px-4 p-2 foo:bg-primary hover:text-white  items-center gap-2 bg-purple-darker "
//           >
//             {item.name}
//           </Link>
//         ))}
//       </div>

//       <ScrollBar orientation="horizontal" className="h-2" />
//     </ScrollArea>
//   );
// };

// export default CategoryList;
import React from "react";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";
import Link from "next/link";
import { cn, convertToHyphenated } from "@/lib/utils";
import { fetchTags } from "@/actions/tag";
import { fetchCategories, getAllCategories } from "@/actions/categories";

interface Prop {
  className?: string;
}
const CategoryList = async ({ className }: Prop) => {
  // const tags: any = await fetchTags();

  // const categories: any = await fetchCategories();
  const categories: any = await getAllCategories();
  // console.log("categiories", categories);
  // console.log("tags", tags);

  console.log("categiories all", categories);

  return (
    <div className="pr-6  mx-auto w-full">
      <ScrollArea className={cn("  scroll-smooth w-auto ", className)}>
        <div className="flex shadow-lg mx-auto  items-center gap-2.5 w-full">
          <Link
            className="inline-flex shadow-lg hover:bg-primary hover:text-white text-light items-center gap-2 bg-purple-darker px-4 p-2"
            href={`https://stripchat.com/`}
            target="_blank" // Open in a new tab
            rel="noopener noreferrer" // Security best practice
          >
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-200 opacity-75"></span>
              <span className="relative inline-flex size-3 rounded-full bg-green-300"></span>
            </span>

            <span className="uppercase text-nowrap text-[13px]">live sex</span>
          </Link>

          <Link
            className="inline-flex text-nowrap font-medium text-primary hover:text-white  hover:bg-primary  items-center gap-2 bg-purple-darker px-4 p-2"
            href="/categories"
          >
            View All Categories
          </Link>

          {categories?.map((item: Category, d: any) => (
            <Link
              href={`/categories/${convertToHyphenated(
                item.name
              )}?sortBy=latest-updates&?page=1`}
              key={item._id + d.toString()}
              className="inline-flex hover:bg-primary text-nowrap font-normal text-light px-4 p-2 foo:bg-primary hover:text-white  items-center gap-2 bg-purple-darker "
            >
              {item.name}
            </Link>
          ))}
        </div>

        <ScrollBar orientation="horizontal" className="h-2 " />
      </ScrollArea>
    </div>
  );
};

export default CategoryList;
