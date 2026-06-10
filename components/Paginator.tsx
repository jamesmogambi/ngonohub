"use client";
import { cn } from "@/lib/utils";
import React, { useState } from "react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface Prop {
    className?: string;
    totalPages: number;
}
const Paginator = ({ className, totalPages = 1 }: Prop) => {
    const currentPath = usePathname();
    // const [currentPage, setCurrentPage] = useState<number>(1);
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;

    const params = new URLSearchParams(searchParams);

    const MAX_VISIBLE_PAGES = 5; // Show 5 pages at a time

    // Calculate the start and end of visible page numbers
    let startPage = Math.max(1, currentPage - Math.floor(MAX_VISIBLE_PAGES / 2));
    let endPage = Math.min(totalPages, startPage + MAX_VISIBLE_PAGES - 1);

    // Adjust startPage if we are at the last pages
    if (endPage - startPage + 1 < MAX_VISIBLE_PAGES) {
        startPage = Math.max(1, endPage - MAX_VISIBLE_PAGES + 1);
    }

    const handlePageChange = (page: number) => {
        params.set("page", page.toString());
        router.replace(`?${params.toString()}`);
    };

    // TODO:// NOT RENDER PAGINATOR IF TOTALPAGES IS 1
    if (totalPages === 1) {
        return null;
    }

    return (
        <div className={cn("mt-8 mb-14", className)}>
            <Pagination className="mt-8 mb-14">
                <PaginationContent>
                    {/* Previous Button */}

                    {currentPage > 1 && (
                        <PaginationItem
                            className="cursor-pointer bg-primary hover:bg-none p-1"
                            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        >
                            <ChevronLeft className="h-9 w-9 flex-shrink-0  text-white" />
                        </PaginationItem>
                    )}

                    {/* Page Numbers */}
                    {/* {startPage > 1 && (
            <>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={() => handlePageChange(1)}
                  className={currentPage === 1 ? "font-bold text-primary" : ""}
                >
                  1
                </PaginationLink>
              </PaginationItem>
              {startPage > 2 && <PaginationEllipsis />}
            </>
          )} */}

                    {Array.from({ length: endPage - startPage + 1 }, (_, index) => {
                        const page = startPage + index;
                        return (
                            <PaginationItem
                                className="bg-purple-darker bg-none hover:bg-none p-1.5 "
                                key={page}
                            >
                                <PaginationLink
                                    href="#"
                                    onClick={() => handlePageChange(page)}
                                    // className={
                                    //   currentPage === page ? "font-bold text-primary" : ""
                                    // }

                                    className={cn(
                                        "bg-none hover:bg-transparent text-light hover:text-light text-lg",
                                        currentPage === page
                                            ? "font-semibold text-primary hover:text-primary"
                                            : "",
                                    )}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        );
                    })}

                    {/* {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <PaginationEllipsis />}
              <PaginationItem>
                <PaginationLink
                  href="#"
                  // onClick={() => handlePageChange(totalPages)}
                  onClick={() => handlePageChange(currentPage * 2)}
                  className={
                    currentPage === totalPages ? "font-bold text-primary" : ""
                  }
                >
                  {totalPages}
                </PaginationLink>
              </PaginationItem>
            </>
          )} */}

                    {/* Next Button */}
                    <PaginationItem
                        className="cursor-pointer bg-primary p-1"
                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    >
                        {/* <PaginationNext
              className="cursor-pointer"
              onClick={() =>
                handlePageChange(Math.min(totalPages, currentPage + 1))
              }
              // disabled={currentPage === totalPages}
            /> */}

                        <ChevronRight className="size-9 text-white" />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    );
};

export default Paginator;
