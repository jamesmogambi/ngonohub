import EmptyList from "@/components/EmptyList";
import React from "react";
import CategoryItem from "./CategoryItem";

interface Prop {
    className?: string;
    categories: any[];
}
const List = ({ categories, className }: Prop) => {
    if (categories.length === 0) return <EmptyList />;
    return (
        <div className="grid grid-cols-1 py-8  gap-y-7 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-x-2 w-full">
            {categories.map((category, o) => (
                <CategoryItem key={category._id + o.toString()} category={category} />
            ))}
        </div>
    );
};

export default List;
