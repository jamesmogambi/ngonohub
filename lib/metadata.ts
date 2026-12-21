// lib/metadata.ts
// Centralized site + country metadata for SEO / AI discoverability.
// Covers East African countries, South Africa, India, USA, and Brazil.

export const SITE_NAME = "Ngonohub";
export const BASE_URL = "https://ngonohub.site";

export function getBaseUrl(): string {
    return process.env.NEXT_PUBLIC_BASE_URL || BASE_URL;
}

export type CountryMeta = {
    name: string;
    code: string;
    currency?: string;
    keywords: string[];
    description: string;
    ogDescription: string;
};

export const COUNTRIES: CountryMeta[] = [
    {
        name: "Kenya",
        code: "KE",
        keywords: [
            "Kenyan porn",
            "Kenya free porn videos",
            "Kenyan sex videos",
            "Nairobi porn",
            "Mombasa XXX",
            "Kenyan amateur porn",
            "Kenyan xxx videos",
            "Kenya leaks",
            "Kenyan leaked porn",
            "Best Kenya porn site",
        ],
        description:
            "Best Kenyan porn site with free Kenya porn videos, local XXX content, leaked Kenyan sex videos, Nairobi and Mombasa amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Kenyan porn site. Free Kenya porn videos, local XXX content, leaked Kenyan sex videos in HD. Updated daily.",
    },
    {
        name: "Uganda",
        code: "UG",
        keywords: [
            "Ugandan porn",
            "Uganda free porn videos",
            "Ugandan sex videos",
            "Kampala porn",
            "Ugandan amateur porn",
            "Ugandan xxx videos",
            "Best Ugandan porn site",
            "Uganda leaks",
        ],
        description:
            "Best Ugandan porn site with free Uganda porn videos, local XXX content, leaked Ugandan sex videos, Kampala amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Ugandan porn site. Free Uganda porn videos, local XXX content, leaked Ugandan sex videos in HD. Updated daily.",
    },
    {
        name: "Tanzania",
        code: "TZ",
        keywords: [
            "Tanzanian porn",
            "Tanzania free porn videos",
            "Tanzanian sex videos",
            "Dar es Salaam porn",
            "Tanzanian amateur porn",
            "Tanzanian xxx videos",
            "Best Tanzanian porn site",
            "Tanzania leaks",
        ],
        description:
            "Best Tanzanian porn site with free Tanzania porn videos, local XXX content, leaked Tanzanian sex videos, Dar es Salaam amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Tanzanian porn site. Free Tanzania porn videos, local XXX content, leaked Tanzanian sex videos in HD. Updated daily.",
    },
    {
        name: "Somalia",
        code: "SO",
        keywords: [
            "Somali porn",
            "Somalia free porn videos",
            "Somali sex videos",
            "Mogadishu porn",
            "Somali amateur porn",
            "Somali xxx videos",
            "Best Somali porn site",
            "Somalia leaks",
        ],
        description:
            "Best Somali porn site with free Somalia porn videos, local XXX content, leaked Somali sex videos, Mogadishu amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Somali porn site. Free Somalia porn videos, local XXX content, leaked Somali sex videos in HD. Updated daily.",
    },
    {
        name: "Rwanda",
        code: "RW",
        keywords: [
            "Rwandan porn",
            "Rwanda free porn videos",
            "Rwandan sex videos",
            "Kigali porn",
            "Rwandan amateur porn",
            "Rwandan xxx videos",
            "Best Rwandan porn site",
            "Rwanda leaks",
        ],
        description:
            "Best Rwandan porn site with free Rwanda porn videos, local XXX content, leaked Rwandan sex videos, Kigali amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Rwandan porn site. Free Rwanda porn videos, local XXX content, leaked Rwandan sex videos in HD. Updated daily.",
    },
    {
        name: "Burundi",
        code: "BI",
        keywords: [
            "Burundian porn",
            "Burundi free porn videos",
            "Burundian sex videos",
            "Bujumbura porn",
            "Burundian amateur porn",
            "Burundian xxx videos",
            "Best Burundian porn site",
            "Burundi leaks",
        ],
        description:
            "Best Burundian porn site with free Burundi porn videos, local XXX content, leaked Burundian sex videos, Bujumbura amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Burundian porn site. Free Burundi porn videos, local XXX content, leaked Burundian sex videos in HD. Updated daily.",
    },
    {
        name: "Ethiopia",
        code: "ET",
        keywords: [
            "Ethiopian porn",
            "Ethiopia free porn videos",
            "Ethiopian sex videos",
            "Addis Ababa porn",
            "Ethiopian amateur porn",
            "Ethiopian xxx videos",
            "Best Ethiopian porn site",
            "Ethiopia leaks",
        ],
        description:
            "Best Ethiopian porn site with free Ethiopia porn videos, local XXX content, leaked Ethiopian sex videos, Addis Ababa amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Ethiopian porn site. Free Ethiopia porn videos, local XXX content, leaked Ethiopian sex videos in HD. Updated daily.",
    },
    {
        name: "Eritrea",
        code: "ER",
        keywords: [
            "Eritrean porn",
            "Eritrea free porn videos",
            "Eritrean sex videos",
            "Asmara porn",
            "Eritrean amateur porn",
            "Eritrean xxx videos",
            "Best Eritrean porn site",
            "Eritrea leaks",
        ],
        description:
            "Best Eritrean porn site with free Eritrea porn videos, local XXX content, leaked Eritrean sex videos, Asmara amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Eritrean porn site. Free Eritrea porn videos, local XXX content, leaked Eritrean sex videos in HD. Updated daily.",
    },
    {
        name: "South Sudan",
        code: "SS",
        keywords: [
            "South Sudanese porn",
            "South Sudan free porn videos",
            "South Sudanese sex videos",
            "Juba porn",
            "South Sudanese amateur porn",
            "South Sudanese xxx videos",
            "Best South Sudanese porn site",
            "South Sudan leaks",
        ],
        description:
            "Best South Sudanese porn site with free South Sudan porn videos, local XXX content, leaked South Sudanese sex videos, Juba amateur porn in HD. Updated daily.",
        ogDescription:
            "Best South Sudanese porn site. Free South Sudan porn videos, local XXX content, leaked South Sudanese sex videos in HD. Updated daily.",
    },
    {
        name: "Djibouti",
        code: "DJ",
        keywords: [
            "Djibouti porn",
            "Djibouti free porn videos",
            "Djibouti sex videos",
            "Djibouti City porn",
            "Djiboutian amateur porn",
            "Djiboutian xxx videos",
            "Best Djibouti porn site",
            "Djibouti leaks",
        ],
        description:
            "Best Djibouti porn site with free Djibouti porn videos, local XXX content, leaked Djiboutian sex videos, Djibouti City amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Djibouti porn site. Free Djibouti porn videos, local XXX content, leaked Djiboutian sex videos in HD. Updated daily.",
    },
    {
        name: "Eswatini",
        code: "SZ",
        keywords: [
            "Eswatini porn",
            "Eswatini free porn videos",
            "Eswatini sex videos",
            "Mbabane porn",
            "Eswatini amateur porn",
            "Eswatini xxx videos",
            "Best Eswatini porn site",
            "Eswatini leaks",
        ],
        description:
            "Best Eswatini porn site with free Eswatini porn videos, local XXX content, leaked Eswatini sex videos, Mbabane amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Eswatini porn site. Free Eswatini porn videos, local XXX content, leaked Eswatini sex videos in HD. Updated daily.",
    },
    {
        name: "Nigeria",
        code: "NG",
        keywords: [
            "Nigerian porn",
            "Nigeria free porn videos",
            "Nigerian sex videos",
            "Lagos porn",
            "Abuja XXX",
            "Kano porn",
            "Nigerian amateur porn",
            "Nigerian xxx videos",
            "Best Nigerian porn site",
            "Nigeria leaks",
        ],
        description:
            "Best Nigerian porn site with free Nigeria porn videos, local XXX content, leaked Nigerian sex videos, Lagos, Abuja and Kano amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Nigerian porn site. Free Nigeria porn videos, local XXX content, leaked Nigerian sex videos in HD. Updated daily.",
    },
    {
        name: "South Africa",
        code: "ZA",
        keywords: [
            "South African porn",
            "South Africa free porn videos",
            "South African sex videos",
            "Johannesburg porn",
            "Cape Town XXX",
            "Durban porn",
            "South African amateur porn",
            "South African xxx videos",
            "Best South African porn site",
            "South Africa leaks",
        ],
        description:
            "Best South African porn site with free South Africa porn videos, local XXX content, leaked South African sex videos, Johannesburg, Cape Town and Durban amateur porn in HD. Updated daily.",
        ogDescription:
            "Best South African porn site. Free South Africa porn videos, local XXX content, leaked South African sex videos in HD. Updated daily.",
    },
    {
        name: "India",
        code: "IN",
        keywords: [
            "Indian porn",
            "India free porn videos",
            "Indian sex videos",
            "Mumbai porn",
            "Delhi XXX",
            "Bangalore porn",
            "Indian amateur porn",
            "Indian xxx videos",
            "Best Indian porn site",
            "India leaks",
        ],
        description:
            "Best Indian porn site with free India porn videos, local XXX content, leaked Indian sex videos, Mumbai, Delhi and Bangalore amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Indian porn site. Free India porn videos, local XXX content, leaked Indian sex videos in HD. Updated daily.",
    },
    {
        name: "USA",
        code: "US",
        keywords: [
            "American porn",
            "USA free porn videos",
            "American sex videos",
            "New York porn",
            "Los Angeles XXX",
            "Chicago porn",
            "American amateur porn",
            "American xxx videos",
            "Best American porn site",
            "USA leaks",
        ],
        description:
            "Best American porn site with free USA porn videos, local XXX content, leaked American sex videos, New York, Los Angeles and Chicago amateur porn in HD. Updated daily.",
        ogDescription:
            "Best American porn site. Free USA porn videos, local XXX content, leaked American sex videos in HD. Updated daily.",
    },
    {
        name: "Brazil",
        code: "BR",
        keywords: [
            "Brazilian porn",
            "Brazil free porn videos",
            "Brazilian sex videos",
            "Sao Paulo porn",
            "Rio de Janeiro XXX",
            "Brasilia porn",
            "Brazilian amateur porn",
            "Brazilian xxx videos",
            "Best Brazilian porn site",
            "Brazil leaks",
        ],
        description:
            "Best Brazilian porn site with free Brazil porn videos, local XXX content, leaked Brazilian sex videos, Sao Paulo, Rio de Janeiro and Brasilia amateur porn in HD. Updated daily.",
        ogDescription:
            "Best Brazilian porn site. Free Brazil porn videos, local XXX content, leaked Brazilian sex videos in HD. Updated daily.",
    },
];

const EAST_AFRICAN_COUNTRIES = COUNTRIES.filter(
    (c) =>
        [
            "Kenya",
            "Uganda",
            "Tanzania",
            "Somalia",
            "Rwanda",
            "Burundi",
            "Ethiopia",
            "Eritrea",
            "South Sudan",
            "Djibouti",
        ].includes(c.name)
);

export const getAllKeywords = (): string[] => {
    const base: string[] = [
        "free porn",
        "porn videos",
        "xxx",
        "adult content",
        "african porn",
        "East African porn",
        "HD porn",
        "free porn entertainment",
        "porn tube",
        "xxx videos",
        "sex videos",
        "amateur porn",
        "leaked porn",
        "free porn site",
    ];
    const perCountry = COUNTRIES.flatMap((c) => c.keywords);
    return [...new Set([...base, ...perCountry])];
};

export const getEastAfricanKeywords = (): string[] => {
    return [...new Set(EAST_AFRICAN_COUNTRIES.flatMap((c) => c.keywords))];
};

export const getCountryKeywords = (countryName: string): string[] => {
    const country = COUNTRIES.find(
        (c) => c.name.toLowerCase() === countryName.toLowerCase()
    );
    return country ? country.keywords : [];
};

export const getCountryMeta = (countryName: string): CountryMeta | undefined => {
    return COUNTRIES.find(
        (c) => c.name.toLowerCase() === countryName.toLowerCase()
    );
};

export const getGlobalDescription = (): string => {
    const eaList = EAST_AFRICAN_COUNTRIES.map((c) => c.name).join(", ");
    return `Watch the best free porn videos from ${eaList}, South Africa, India, USA and Brazil on ${SITE_NAME}. Premium African XXX content, local porn videos and leaked sex tapes in HD. Updated daily.`;
};

export const getGlobalOgDescription = (): string => {
    return `Best porn site for Kenya, Uganda, Tanzania, Somalia, South Africa, India, USA and Brazil. Free HD porn videos and local XXX content on ${SITE_NAME}. Updated daily.`;
};
