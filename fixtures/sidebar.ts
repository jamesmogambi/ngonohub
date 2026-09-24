import { FaceIcon, LightningBoltIcon } from "@radix-ui/react-icons";
import {
    AlignJustify,
    Eye,
    Star,
    Tag,
    ThumbsUp,
    Users,
    History,
    List,
    Clock,
    Video,
} from "lucide-react";

export const navItems = [
    {
        id: 1,
        name: "Latest",
        path: "/videos?sortBy=createdAt",
        icon: {
            name: "lightning",
            icon: LightningBoltIcon,
            classes: "",
        },
    },
    {
        id: 2,
        name: "Top Rated",
        path: "/videos?sortBy=rating",
        icon: {
            name: "thumbs-up",
            classes: "h-5 w-5",
            icon: ThumbsUp,
        },
    },

    {
        id: 3,
        name: "Popular",
        path: "/videos?sortBy=popularity",
        icon: {
            name: "thumbs-up",
            classes: "h-6 w-6",
            icon: Eye,
        },
    },

    {
        id: 4,
        name: "Pornstars",
        path: "#",
        icon: {
            name: "thumbs-up",
            classes: "",
            icon: Star,
        },
    },
    {
        id: 488,
        name: "Watch history",
        path: "/history?page=1",
        icon: {
            name: "history",
            classes: "",
            icon: History,
        },
    },

    {
        id: 32324,
        name: "Watch Later",
        path: "/members/62637/?s=watch_later_videos",
        icon: {
            name: "watch-later",
            classes: "",
            icon: Video,
        },
    },
    {
        id: 48992,
        name: "Playlists",
        path: "/playlists",
        icon: {
            name: "playlists",
            classes: "",
            icon: List,
        },
    },
    {
        id: 5,
        name: "Categories",
        path: "/categories",
        icon: {
            name: "tag",
            classes: "h-5 w-5",
            icon: Tag,
        },
    },

    {
        id: 698989,
        name: "Kenya Escorts",
        path: "https://xxx.kenyadesires.xyz/",
        icon: {
            name: "tag",
            classes: "h-5 w-5",
            icon: Users,
        },
    },
];
