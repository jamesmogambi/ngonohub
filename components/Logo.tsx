import Link from "next/link";

export const MobileLogo = () => {
    return (
        <Link href="/">
            <img src="/logo.svg" alt="NgonoHub" className="h-10 w-auto" />
        </Link>
    );
};

const Logo = () => {
    return (
        <div>
            <div className="flex md:hidden">
                <MobileLogo />
            </div>
            <Link href="/" className="md:flex tracking-tight uppercase text-lg hidden items-center gap-2">
                <img src="/logo.svg" alt="NgonoHub" className="h-10 w-auto" />
            </Link>
        </div>
    );
};

export default Logo;
