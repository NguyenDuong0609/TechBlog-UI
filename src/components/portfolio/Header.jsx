'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggler from './ThemeToggler';
import MobileNav from './MobileNav';
import Image from 'next/image';
import { Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#services', label: 'Services' },
    { href: '/#projects', label: 'My Projects' },
    { href: pathname === '/' ? '#contact' : '/#contact', label: 'Contact' },
    { href: '/blog', label: 'Blog', badge: true },
  ];

  const [activeTab, setActiveTab] = useState(() => {
    if (pathname.startsWith('/blog')) return '/blog';
    if (pathname.startsWith('/projects')) return '/#projects';
    if (pathname === '/contact') return '/#contact';
    return '/';
  });

  const isClickScrolling = useRef(false);
  const clickTimer = useRef(null);

  useEffect(() => {
    if (pathname !== '/') {
      if (!isClickScrolling.current) {
        if (pathname.startsWith('/blog')) setActiveTab('/blog');
        else if (pathname.startsWith('/projects')) setActiveTab('/#projects');
        else if (pathname === '/contact') setActiveTab('/#contact');
        else setActiveTab(pathname);
      }
      return;
    }

    // Initial check for hash on page load
    if (!isClickScrolling.current) {
      const currentHash = window.location.hash;
      if (currentHash === '#about') {
        setActiveTab('/#about');
        const el = document.getElementById('about');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (currentHash === '#services') {
        setActiveTab('/#services');
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (currentHash === '#projects' || currentHash === '#work') {
        setActiveTab('/#projects');
        const el = document.getElementById('projects') || document.getElementById('work');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (currentHash === '#contact') {
        setActiveTab(pathname === '/' ? '#contact' : '/#contact');
        setTimeout(() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      } else {
        setActiveTab('/');
      }
    }

    const handleScroll = () => {
      if (isClickScrolling.current) return;

      const aboutEl = document.getElementById('about');
      const servicesEl = document.getElementById('services');
      const projectsEl = document.getElementById('projects') || document.getElementById('work');
      const contactEl = document.getElementById('contact');

      if (!aboutEl || !servicesEl) return;

      const aboutRect = aboutEl.getBoundingClientRect();
      const servicesRect = servicesEl.getBoundingClientRect();
      const projectsRect = projectsEl?.getBoundingClientRect();
      const contactRect = contactEl?.getBoundingClientRect();

      // Trigger threshold from top of viewport (~80px fixed header + offset)
      const triggerOffset = 220;

      if (contactRect && contactRect.top <= triggerOffset) {
        setActiveTab(pathname === '/' ? '#contact' : '/#contact');
      } else if (projectsRect && projectsRect.top <= triggerOffset) {
        setActiveTab('/#projects');
      } else if (servicesRect && servicesRect.top <= triggerOffset) {
        setActiveTab('/#services');
      } else if (aboutRect && aboutRect.top <= triggerOffset) {
        setActiveTab('/#about');
      } else {
        setActiveTab('/');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (clickTimer.current) clearTimeout(clickTimer.current);
    };
  }, [pathname]);

  const handleNavClick = (e, href) => {
    // Kích hoạt ngay lập tức active tab để viên thuốc màu cam lướt ngay khi click
    isClickScrolling.current = true;
    setActiveTab(href);
    clearTimeout(clickTimer.current);
    clickTimer.current = setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);

    // Nếu đang ở trang chủ '/' và click vào các section cùng trang
    if (pathname === '/') {
      if (href === '/') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
      } else if (href === '/#about') {
        e.preventDefault();
        const el = document.getElementById('about');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', '#about');
        }
      } else if (href === '/#services') {
        e.preventDefault();
        const el = document.getElementById('services');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', '#services');
        }
      } else if (href === '/#projects') {
        e.preventDefault();
        const el = document.getElementById('projects') || document.getElementById('work');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.history.pushState(null, '', '#projects');
        }
      } else if (href === '/#contact' || href === '#contact') {
        e.preventDefault();
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', '#contact');
        }
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="h-20 max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand: ND Tech Logo Lockup */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          aria-label="ND Tech - Trang chủ"
        >
          {/* Logo Monogram */}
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
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white select-none leading-none">
              ND<span className="text-blue-600 font-bold ml-1">Tech</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 leading-tight mt-0.5 hidden sm:block">
              Backend &amp; DevOps
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Menu (Single Line whitespace-nowrap with Framer Motion Active Pill) */}
        <nav className="hidden lg:flex items-center p-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-800 shadow-xs relative">
          {navLinks.map((link) => {
            const isActive = activeTab === link.href;
            return (
              <Link
                key={link.href}
                className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-colors duration-200 whitespace-nowrap flex items-center gap-1 shrink-0 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 bg-transparent'
                }`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-orange-600 rounded-full shadow-xs -z-0"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
                {link.badge && (
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 relative z-10 transition-colors ${
                      isActive ? 'text-white' : 'text-blue-600 dark:text-blue-400'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggler />

          <Link
            aria-label="Connect via Email"
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hidden sm:flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors shadow-sm"
            href={pathname === '/' ? '#contact' : '/#contact'}
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            <Mail className="w-4 h-4" />
          </Link>

          {/* Mobile Navigation Trigger */}
          <div className="lg:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
