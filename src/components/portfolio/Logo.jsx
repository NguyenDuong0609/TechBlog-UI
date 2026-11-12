'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Logo = () => {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
      aria-label="ND Tech - Trang chủ"
    >
      {/* Monogram Logo Image */}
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
      <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white select-none">
        ND<span className="text-blue-600 font-bold ml-1">Tech</span>
      </span>
    </Link>
  );
};

export default Logo;
