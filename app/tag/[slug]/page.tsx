import { permanentRedirect } from "next/navigation";

type Props = {
    params: Promise<{ slug: string }>;
};

// Legacy `/tag/[slug]` URL -> canonical `/tags/[slug]` (301)
const page = async ({ params }: Props) => {
    const { slug } = await params;
    permanentRedirect(`/tags/${slug}`);
};

export default page;