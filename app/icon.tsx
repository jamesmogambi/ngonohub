import { ImageResponse } from "next/og";

// Image metadata
export const size = {
    width: 40,
    height: 40,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
    return new ImageResponse(
        // ImageResponse JSX element
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "20%",
                background: "linear-gradient(135deg, #2a1c42 0%, #1f1531 100%)",
                boxShadow: "inset 0 0 0 3px #e93458",
            }}
        >
            <span
                style={{
                    padding: "0 3px",
                    fontSize: 16,
                    fontWeight: "bolder",
                    color: "white",
                    letterSpacing: "-1px",
                    textShadow: "0 1px 2px rgba(0,0,0,0.4)",
                }}
            >
                xxx
            </span>
        </div>,
        // ImageResponse options
        {
            // For convenience, we can re-use the exported icons size metadata
            // config to also set the ImageResponse's width and height.
            ...size,
        },
    );
}
