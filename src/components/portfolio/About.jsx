'use client';

import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, Copy, Check, Award, GraduationCap } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('duong.nguyen@email.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="about" className="w-full bg-slate-100/60 dark:bg-slate-900/40 py-16 lg:py-24 border-y border-slate-200 dark:border-slate-800 transition-colors scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        {/* Section Tag Header */}
        <div className="flex items-center gap-2.5 mb-8">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">About me</h2>
        </div>

        {/* Tab Switcher Navigation */}
        <div className="inline-flex p-1 rounded-full bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-800 mb-12 shadow-sm">
          <button
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'personal'
                ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            onClick={() => setActiveTab('personal')}
          >
            Personal Info
          </button>
          <button
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'quals'
                ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            onClick={() => setActiveTab('quals')}
          >
            Qualifications
          </button>
          <button
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === 'skills'
                ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
            onClick={() => setActiveTab('skills')}
          >
            Skills
          </button>
        </div>

        {/* Split Layout: Profile Visual & Info Content */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Secondary Portrait Visual with Elongated Fluid Pebble Shape */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div
              className="relative w-64 h-64 sm:w-72 sm:h-72 overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-[#e8e6e3] dark:bg-slate-800 shadow-sm transition-all duration-500 hover:scale-[1.02]"
              style={{
                borderRadius: '58% 42% 48% 52% / 52% 58% 42% 48%',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/avatar.jpg"
                alt="Dương Nguyễn - Fullstack & DevOps Engineer"
                className="w-full h-full object-cover object-center select-none"
              />
            </div>

            {/* Status Indicator Pill with Crisp Border */}
            <div className="mt-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200">
                Available for Senior DevOps Roles
              </span>
            </div>
          </div>

          {/* Right: Tab Contents */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Personal Info Panel */}
            {activeTab === 'personal' && (
              <div className="space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  Engineering Resilient Systems &amp; Scalable Infrastructure
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  I specialize in architecting distributed backend services with high concurrency, reliable database
                  schemas, and automated zero-downtime CI/CD workflows. Operating on the belief that software
                  reliability is an intentional design choice, not an afterthought.
                </p>

                {/* Metadata Grid with Crisp 1px Borders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
                  {/* Name */}
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-slate-400 dark:text-slate-500">Full Name</span>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">Dương Nguyễn</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-slate-400 dark:text-slate-500">Phone / Zalo</span>
                      <a href="tel:+84988776655" className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-orange-500 transition-colors">
                        +84 (0) 988 776 655
                      </a>
                    </div>
                  </div>

                  {/* Email - Full width without truncate */}
                  <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs col-span-1 sm:col-span-2">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-orange-500" />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs font-mono text-slate-400 dark:text-slate-500">Email Address</span>
                        <a
                          href="mailto:duong.nguyen@email.com"
                          className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-orange-500 transition-colors block break-all"
                        >
                          duong.nguyen@email.com
                        </a>
                      </div>
                    </div>

                    {/* Copy 1-Click Button */}
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all shrink-0 cursor-pointer active:scale-95 shadow-xs"
                      title="Sao chép email"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs col-span-1 sm:col-span-2">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-slate-400 dark:text-slate-500">Location</span>
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        Hanoi, Vietnam (On-site / Remote &amp; Relocation Capable)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Core Toolchain Container with Crisp 1px Border */}
                <div className="mt-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-500">
                      Core Toolchain &amp; Tech Stack
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      English (Proficient) • Vietnamese (Native)
                    </span>
                  </div>

                  {/* Backend & API */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Backend &amp; API
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Node.js', 'NestJS', 'PHP / Laravel', 'RESTful API', 'gRPC', 'Microservices'].map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg text-xs font-medium transition-colors bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/70 dark:text-slate-300 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* DevOps & Cloud */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      DevOps &amp; Cloud
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['Docker', 'Kubernetes', 'Helm', 'GitLab CI', 'GitHub Actions', 'HAProxy', 'NGINX'].map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg text-xs font-medium transition-colors bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/70 dark:text-slate-300 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Databases & Observability */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Databases &amp; Observability
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prometheus', 'Grafana', 'ELK Stack'].map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg text-xs font-medium transition-colors bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/70 dark:text-slate-300 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-500"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Qualifications Panel */}
            {activeTab === 'quals' && (
              <div className="space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  Certifications &amp; Engineering Education
                </h3>
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <Award className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Certified Kubernetes Administrator (CKA)</h4>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">The Linux Foundation • 2023 - 2026</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">Cluster architecture, workload troubleshooting, networking security policies, persistent storage orchestration.</p>
                    </div>
                  </div>
                  <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">B.S. in Computer Science &amp; Information Systems</h4>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">Hanoi University of Science and Technology (HUST)</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">Core specialization in Distributed Systems, Operating System Internals, and Computer Networks.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Skills Panel */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  Specialized Competency Matrix
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'Kubernetes & Container Orchestration', pct: '95%' },
                    { name: 'CI/CD & GitOps (GitLab/Actions/Argo)', pct: '92%' },
                    { name: 'Backend Architecture (Node, PHP, gRPC)', pct: '90%' },
                    { name: 'Observability & SLIs/SLOs (Prom/Grafana)', pct: '88%' },
                  ].map((s) => (
                    <div key={s.name} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                      <div className="flex justify-between items-center mb-2.5">
                        <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">{s.name}</span>
                        <span className="text-xs font-mono font-bold text-orange-500">{s.pct}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full transition-all duration-500" style={{ width: s.pct }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
