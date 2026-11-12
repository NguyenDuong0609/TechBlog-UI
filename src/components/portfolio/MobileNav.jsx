'use client';

import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/portfolio/ui/sheet";
import { AlignJustify } from "lucide-react";
import Nav from "./Nav";
import Logo from "./Logo";
import Socials from "./Socials";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <button
        type="button"
        className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400"
        aria-label="Open Mobile Menu"
      >
        <AlignJustify className="w-5 h-5" />
      </button>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors cursor-pointer"
          aria-label="Open Mobile Menu"
        >
          <AlignJustify className="w-5 h-5" />
        </button>
      </SheetTrigger>
      <SheetContent className="bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between">
        <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
        <SheetDescription className="sr-only">Navigation links and social profiles</SheetDescription>
        <div className="flex flex-col items-center justify-between h-full py-8">
          <div className="flex flex-col items-center gap-y-12 w-full">
            <Logo />
            <Nav
              containerStyles="flex flex-col items-center gap-y-5"
              linkStyles="text-xl font-semibold text-slate-700 dark:text-slate-200 hover:text-orange-500 transition-colors"
              onLinkClick={() => setIsOpen(false)}
            />
            <Socials containerStyles="flex gap-x-4 text-slate-600 dark:text-slate-400" iconsStyles="text-2xl" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
