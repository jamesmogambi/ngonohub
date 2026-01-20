import { getLatestVideos, getVideos } from "@/actions/video";
import VideoListDefault from "@/components/VideoListDefault";

export default async function Home() {
  // get random videos

  const randomVideos = await getVideos({ sortBy: "most-popular", limit: 40 });

  const newVideos = await getVideos({ sortBy: "latest-updates", limit: 40 });

  // TODO: GET NEWEST UPLOADED VIDEOS

  const newestVideos = await getLatestVideos(40);
  // get latest videos

  return (
    <div className="">
      <main className="min-screen">
        <VideoListDefault
          title="Free Porn Videos"
          videos={newestVideos}
          path={`/videos/?sortBy=most-popular`}
        />

        <VideoListDefault
          title="New Porn Videos"
          videos={newVideos?.videos}
          pagination
          path={`/videos/?sortBy=latest-updates`}
        />
      </main>
    </div>
  );
}
