'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Server, Rocket, Send, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-16 md:py-20 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 scroll-mt-20">
      {/* Left Hero Column */}
      <div className="flex-1 flex flex-col items-start space-y-6 z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400 text-xs font-mono font-semibold uppercase tracking-wider border border-orange-500/20">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping"></span>
          BACKEND &amp; DEVOPS ENGINEER
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.1]">
          Hello, my name is <br className="hidden sm:inline" />
          <span className="text-orange-500 tracking-tight">Dương Nguyễn</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          Engineer specialized in designing high-concurrency backend microservices, resilient on-premise cloud
          infrastructure, and automated zero-downtime CI/CD workflows from A to Z.
        </p>

        {/* Action Buttons & Socials */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm tracking-wide transition-all duration-200 shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 active:scale-95"
            href="/contact"
          >
            <span>Contact me</span>
            <Send className="w-4 h-4" />
          </Link>
          <a
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 transition-all duration-200 font-semibold text-sm shadow-sm hover:shadow active:scale-95"
            href="https://www.topcv.vn/xem-cv/AFQCAFZVXwEAAQBWA1IAU1ZYBVUCBFVWAwxbAQ3f93"
            target="_blank"
            rel="noreferrer"
          >
            <span>View TopCV</span>
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </a>
        </div>

        {/* Social Links Row */}
        <div className="flex items-center gap-3 pt-3 text-slate-500 dark:text-slate-400">
          <a
            aria-label="GitHub"
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-150 shadow-sm"
            href="https://github.com"
            rel="noreferrer"
            target="_blank"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-150 shadow-sm"
            href="https://linkedin.com"
            rel="noreferrer"
            target="_blank"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            aria-label="Direct Email"
            className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-150 shadow-sm"
            href="mailto:duong.nguyen@email.com"
          >
            <Mail className="w-4 h-4" />
          </a>
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            <span>Hanoi, Vietnam (UTC+7)</span>
          </div>
        </div>
      </div>

      {/* Right Hero Visual - Organic Pebble Avatar with Floating Badges */}
      <div className="relative w-full max-w-[480px] lg:w-[480px] flex justify-center items-center py-6">
        {/* Decorative ambient color blooms */}
        <div className="absolute -top-6 -right-6 w-72 h-72 rounded-full bg-orange-500/15 dark:bg-orange-500/20 blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute -bottom-8 -left-6 w-64 h-64 rounded-full bg-blue-500/10 dark:bg-blue-500/15 blur-3xl -z-10 pointer-events-none"></div>

        {/* Framed Engineer Photo with Organic Fluid Pebble Shape */}
        <div
          className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] md:w-[390px] md:h-[390px] overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-[#e8e6e3] dark:bg-slate-800 shadow-sm transition-all duration-500"
          style={{
            borderRadius: '60% 40% 50% 50% / 55% 45% 55% 45%',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/avatar.jpg"
            alt="Dương Nguyễn - Backend & DevOps Engineer"
            className="w-full h-full object-cover object-center select-none hover:scale-105 transition-transform duration-700 ease-out"
          />
        </div>

        {/* Floating Achievement Metric 1 (Top Left) */}
        <div
          className="absolute z-10 -top-2 left-0 sm:left-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-2xl shadow-xs flex items-center gap-3 text-slate-800 dark:text-slate-100 animate-bounce"
          style={{ animationDuration: '4s' }}
        >
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-tight">5+ Years</div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Experience</div>
          </div>
        </div>

        {/* Floating Achievement Metric 2 (Right) */}
        <div className="absolute z-10 top-1/2 -right-4 sm:-right-8 -translate-y-1/2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-2xl shadow-xs flex items-center gap-3 text-slate-800 dark:text-slate-100">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-orange-500 flex items-center justify-center shrink-0">
            <Server className="w-5 h-5 text-orange-500" />
          </div>
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-tight">10+ Tech</div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Ecosystems</div>
          </div>
        </div>

        {/* Floating Achievement Metric 3 (Bottom Left, Orange Accent) */}
        <div className="absolute z-10 -bottom-4 left-6 sm:left-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-2xl shadow-xs flex items-center gap-3 text-slate-800 dark:text-slate-100">
          <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs shrink-0">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-tight">3+ Prod</div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Live Clusters</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
