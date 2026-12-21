// app/apple-icon.tsx
import { ImageResponse } from "next/og";

// Image metadata
export const size = {
    width: 180,
    height: 180,
};
export const contentType = "image/png";

// Image generation
export default function AppleIcon() {
    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#2a1c42", // Your brand purple
                borderRadius: 45, // Rounded corners for iOS style
                position: "relative",
            }}
        >
            {/* Border ring */}
            <div
                style={{
                    position: "absolute",
                    inset: 8,
                    borderRadius: 37,
                    border: "5px solid #e93458", // Your brand pink/red
                }}
            />

            {/* Main text */}
            <div
                style={{
                    fontSize: 72,
                    fontWeight: 900,
                    color: "#e93458",
                    letterSpacing: "-2px",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    textShadow: "0 0 30px rgba(233, 52, 88, 0.3)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 0,
                }}
            >
                <span>NH</span>
            </div>
        </div>,
        {
            ...size,
        },
    );
}
