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
                fontSize: 22,
                background: "#2a1c42",
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bolder",
            }}
        >
            <div
                style={{
                    borderWidth: 4,
                    color: "#e93458",
                    borderRadius: 5,
                    borderColor: "#e93458",
                }}
            >
                PN
            </div>
        </div>,
        // ImageResponse options
        {
            // For convenience, we can re-use the exported icons size metadata
            // config to also set the ImageResponse's width and height.
            ...size,
        },
    );
}
