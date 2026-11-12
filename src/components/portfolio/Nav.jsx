'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const links = [
    { path: '/', label: 'Home' },
    { path: '/#about', label: 'About' },
    { path: '/#services', label: 'Services' },
    { path: '/#projects', label: 'My Projects' },
    { path: '/#contact', label: 'Contact' },
    { path: '/blog', label: 'Blog' },
];

const Nav = ({ containerStyles, linkStyles, underlineStyles, onLinkClick }) => {
    const path = usePathname();
    const [activeTab, setActiveTab] = useState(() => {
        if (path.startsWith('/blog')) return '/blog';
        if (path.startsWith('/projects')) return '/#projects';
        if (path === '/contact') return '/#contact';
        return '/';
    });

    useEffect(() => {
        if (path !== '/') {
            if (path.startsWith('/blog')) setActiveTab('/blog');
            else if (path.startsWith('/projects')) setActiveTab('/#projects');
            else if (path === '/contact') setActiveTab('/#contact');
            else setActiveTab(path);
            return;
        }

        const hash = window.location.hash;
        if (hash === '#about') setActiveTab('/#about');
        else if (hash === '#services') setActiveTab('/#services');
        else if (hash === '#projects' || hash === '#work') setActiveTab('/#projects');
        else if (hash === '#contact') setActiveTab('/#contact');
        else setActiveTab('/');
    }, [path]);

    const handleClick = (linkPath) => {
        setActiveTab(linkPath);
        if (onLinkClick) {
            onLinkClick();
        }
        if (path === '/' && (linkPath.startsWith('/#') || linkPath.startsWith('#'))) {
            const id = linkPath.replace('/#', '').replace('#', '');
            const el = document.getElementById(id) || (id === 'projects' ? document.getElementById('work') : null);
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    };

    return (
        <nav className={`${containerStyles}`}>
            {links.map((link, index) => {
                const isActive = activeTab === link.path;
                return (
                    <Link
                        href={link.path}
                        key={index}
                        className={`capitalize ${linkStyles} ${isActive ? 'text-orange-600 font-bold' : ''} hover:text-orange-500 transition-colors whitespace-nowrap`}
                        onClick={() => handleClick(link.path)}
                    >
                        {isActive && underlineStyles && (
                            <motion.span
                                initial={{ y: '-100%' }}
                                animate={{ y: 0 }}
                                transition={{ type: 'tween' }}
                                layoutId="underline"
                                className={`${underlineStyles}`}
                            />
                        )}
                        {link.label}
                    </Link>
                );
            })}
        </nav>
    );
};

export default Nav;
