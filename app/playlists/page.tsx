import React from "react";

// TODO:// GET PLAYLIST BY ID
const page = ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return <div className="text-5xl">Playlists......</div>;
};

export default page;
