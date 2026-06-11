// components/PathAwareSection.tsx
"use client";

import {usePathname} from "next/navigation";

export default function PathAwareSection() {
    const pathname = usePathname();

    if (pathname.startsWith("/information")) return null;

    return (
        <section>
            <p className="text-[15px]  text-start text-light ">
                Exclusive new porn videos and best sex movies available absolutely for free. Every
                minute new porn video for download and streaming. kenyantapes.com! On kenyantapes.com latest
                porn videos are constantly appearing. Come to us every day and watch porn videos
                with an age limit of 18+. Here you can find not only naked tits and caps of girls.
                Here women boldly take the members of strangers in front of the camera in their
                mouths and suck them off with gusto until they feel a powerful erection of men. Then
                the actresses give themselves to the men in all the cracks. If the ladies have more
                than one partner, they continue to suck while they are being fucked. Sometimes girls
                participate in orgies, and guys simultaneously plug all the holes of libertines with
                phalluses, and then the whole crowd ends up on the naked bodies of perverts. Just
                get comfortable, spread your legs or dump your dick, and start watching.
            </p>
        </section>
    );
}
