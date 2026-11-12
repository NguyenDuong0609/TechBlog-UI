'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-slate-950 mt-16 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
              Building resilient systems, one container at a time.
            </p>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Copyright © Dương Nguyễn. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            aria-label="GitHub Profile"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors shadow-sm"
            href="https://github.com"
            rel="noreferrer"
            target="_blank"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            aria-label="LinkedIn Network"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors shadow-sm"
            href="https://linkedin.com"
            rel="noreferrer"
            target="_blank"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <Link
            aria-label="Contact Inquiries"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors shadow-sm"
            href="/contact"
          >
            <Mail className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
