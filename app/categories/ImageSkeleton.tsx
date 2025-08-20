import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import React from "react";

const ImageSkeleton = ({ className }: { className?: string }) => {
  return (
    <Skeleton
      className={cn(
        "bg-purple-darker w-full  relative h-[120px] lg:h-[150px]",
        className
      )}
    />
  );
};

export default ImageSkeleton;
