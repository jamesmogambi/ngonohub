import React from "react";
import List from "./List";
import { Metadata } from "next";
import { getAllCategories } from "@/server-actions/category.action";
import { Category, CategoryResponse } from "@/types/category";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "Kenyan Porn Categories - Browse Local Adult Content",
    description:
        "Explore a wide range of Kenyan porn categories, including amateur tapes, local girls, and more on KenyaTapes.com",
};

const page = async () => {
    const res: CategoryResponse = await getAllCategories();

    if (!res.success || !res.data) {
        notFound();
    }

    const categories: Category[] = Array.isArray(res.data) ? res.data : [res.data];

    return (
        <div>
            {/* <h1 className="text-2xl md:text-3xl font-black text-primary mb-6">
                Porn Categories on NgonoHub
            </h1>
            <p className="text-muted-foreground mb-8">
                Browse {categories?.length || 0} adult video categories
            </p> */}

            <List categories={categories} />
        </div>
    );
};

export default page;
