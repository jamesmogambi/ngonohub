export function trackSignUp(method: "email" | "google") {
    if (typeof window === "undefined") return;
    const gtag = (window as any).gtag;
    if (typeof gtag === "function") {
        gtag("event", "sign_up", { method });
    }
}
