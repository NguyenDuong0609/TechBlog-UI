'use client';

import React from 'react';
import { Layers, Server, ShieldCheck } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="w-full py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            My Services
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 text-center max-w-xl mb-12 leading-relaxed">
          End-to-end engineering capabilities — from writing clean, testable backend code to deploying and monitoring
          it reliably in high-traffic production.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {/* Service Card 1 */}
          <div className="group rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center mb-6 transition-all duration-200">
              <Layers className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-3">
              Backend Development
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Designing scalable REST &amp; gRPC APIs, modular service architecture, transactional databases, and
              resilient event-driven systems.
            </p>
          </div>

          {/* Service Card 2 */}
          <div className="group rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center mb-6 transition-all duration-200">
              <Server className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-3">
              DevOps &amp; Infrastructure
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Automating CI/CD pipelines, containerizing workloads with Docker, and orchestrating high-availability
              Kubernetes bare-metal or cloud clusters.
            </p>
          </div>

          {/* Service Card 3 */}
          <div className="group rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center mb-6 transition-all duration-200">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-3">
              Security &amp; Performance
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Zero-trust secret management, strict RBAC protocols, query optimizations, Redis multi-tier caching, and
              real-time observability telemetry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
