import React, { Suspense } from "react";
import { fetchCategories, getAllCategories } from "@/actions/categories";
import List from "./List";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Porn Videos Categories And New XXX Movies - NaiPorn.com",
  description: "NaiPorn.com",
};

const page = async () => {
  const categories: any = await getAllCategories();
  return (
    <div>
      <List categories={categories} />
    </div>
  );
};

export default page;
