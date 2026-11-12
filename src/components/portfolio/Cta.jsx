'use client';

import React from 'react';
import Link from 'next/link';
import { Send } from 'lucide-react';

const Cta = () => {
  return (
    <section className="w-full pb-16 pt-8">
      <div className="max-w-4xl mx-auto px-6 sm:px-12 py-10 sm:py-12 text-center flex flex-col items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xs">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight mb-4">
          Prepared to turn your ideas into <br />
          reality? I&apos;m here to help
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg mb-8 leading-relaxed">
          Let&apos;s architect rock-solid backend services, container workflows, and automated cloud systems together.
        </p>
        <Link
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm tracking-wide transition-all duration-200 shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 active:scale-95"
          href="/#contact"
        >
          <span>Contact me</span>
          <Send className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default Cta;
