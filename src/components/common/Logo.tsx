import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    showText?: boolean;
    href?: string;
}

export default function Logo({ className, showText = true, href = "/" }: LogoProps) {
    return (
        <Link
            href={href}
            className={cn("flex items-center gap-2.5 shrink-0 group focus:outline-none", className)}
            aria-label="ND Tech - Trang chủ"
        >
            {/* Logo Image */}
            <div className="relative w-8 h-8 md:w-9 md:h-9 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                <Image
                    src="/nd_tech_monogram_logo.png"
                    alt="ND Tech Logo"
                    width={36}
                    height={36}
                    priority
                    className="object-contain w-full h-full"
                />
            </div>

            {/* Brand Text Lockup */}
            {showText && (
                <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white select-none">
                    ND<span className="text-blue-600 font-bold ml-1">Tech</span>
                </span>
            )}
        </Link>
    );
}
