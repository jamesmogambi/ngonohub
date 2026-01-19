import { getLatestVideos, getVideos } from "@/actions/video";
import VideoListDefault from "@/components/VideoListDefault";

export default async function Home() {
  // get random videos

  // TODO: Get the newest uploaded videos to always make sure your data is latest
  const randomVideos = await getVideos({ sortBy: "most-popular", limit: 40 });
  const { data: newestVideos } = await getLatestVideos({ limit: 40 });
  const newVideos = await getVideos({ sortBy: "latest-updates", limit: 40 });

  // get latest videos

  // const latestVideos =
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
          videos={randomVideos?.videos}
          pagination
          path={`/videos/?sortBy=most-popular`}
        />
      </main>
    </div>
  );
}
