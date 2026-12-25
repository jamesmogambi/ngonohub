"use client";
import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { createUser } from "@/server-actions/user.action";
import { trackSignUp } from "@/lib/analytics";

export default function OAuthCallbackPage() {
    const { user, isLoaded } = useUser();
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (!isLoaded || !user || saved) return;
        setSaved(true);
        createUser({ uid: user.id })
            .then((result) => {
                if (result?.success && result?.created) {
                    trackSignUp("google");
                }
            })
            .catch(console.error);
    }, [user, isLoaded, saved]);

    return <AuthenticateWithRedirectCallback />;
}
