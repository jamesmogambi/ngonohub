import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const CategoryListSkeleton = () => {
    return (
        <div className="grid grid-cols-1 py-8 gap-y-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
            {Array.from({ length: 35 }).map((_, index) => (
                <div key={index} className="w-full">
                    <Skeleton className="bg-purple-darker rounded-none h-[150px]" />

                    <Skeleton className="mt-2 bg-purple-darker rounded-none w-14 p-2"></Skeleton>
                </div>
            ))}
        </div>
    );
};

export default CategoryListSkeleton;
