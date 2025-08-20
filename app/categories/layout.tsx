"use client";
import SearchInput from "@/components/SearchInput";
import React, { use } from "react";
import MySearchInput from "./MySearchInput";
import { usePathname } from "next/navigation";

interface Prop {
  children?: React.ReactNode;
}

const layout = ({ children }: Prop) => {
  const path = usePathname();
  return (
    <div className="py-4">
      <div className="space-y-5">
        {path === "/categories" ? (
          <h1>Porn Video Categories</h1>
        ) : (
          <h1>Porn Videos</h1>
        )}

        <MySearchInput />
      </div>
      {children}
    </div>
  );
};

export default layout;
