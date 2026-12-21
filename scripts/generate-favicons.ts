import sharp from "sharp";
import fs from "fs";
import path from "path";
import imagesToIco from "png-to-ico";

const sizes = [
    { name: "favicon-16x16.png", size: 16 },
    { name: "favicon-32x32.png", size: 32 },
    { name: "favicon-48x48.png", size: 48 },
    { name: "apple-touch-icon.png", size: 180 },
];

const svg = `
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="url(#grad)" />
    <rect x="2" y="2" width="60" height="60" rx="10" fill="none" stroke="#e93458" stroke-width="3" />
    <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="64" y2="64">
            <stop offset="0%" stop-color="#2a1c42" />
            <stop offset="100%" stop-color="#1f1531" />
        </linearGradient>
    </defs>
    <text x="32" y="42" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="900" fill="#e93458" letter-spacing="-1">PN</text>
</svg>
`;

async function generate() {
    const publicDir = path.join(process.cwd(), "public");
    const imagesDir = path.join(publicDir, "images");

    fs.mkdirSync(imagesDir, { recursive: true });

    for (const { name, size } of sizes) {
        const publicPath = path.join(publicDir, name);
        const imagesPath = path.join(imagesDir, name);

        const buffer = await sharp(Buffer.from(svg))
            .resize(size, size)
            .png()
            .toBuffer();

        fs.writeFileSync(publicPath, buffer);
        fs.writeFileSync(imagesPath, buffer);

        console.log(`Generated ${name}`);
    }

    const icoBuffer = await imagesToIco([path.join(publicDir, "favicon-32x32.png")]);
    fs.writeFileSync(path.join(publicDir, "favicon.ico"), icoBuffer);
    console.log("Generated favicon.ico");

    console.log("Done");
}

generate().catch((err) => {
    console.error(err);
    process.exit(1);
});
