'use client';

import React from 'react';
import { Shield, Activity, GitBranch } from 'lucide-react';

const Reviews = () => {
  return (
    <section className="w-full py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center">
        <div className="flex items-center gap-2.5 mb-12">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Engineering Highlights
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
          {/* Highlight 1 */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Security First</h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Zero-Trust Architecture</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Zero hardcoded secrets, automated dynamic lease expirations through Vault, and strict mTLS inter-service
              authentication across every microservice pod.
            </p>
          </div>

          {/* Highlight 2 */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Production Mindset</h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Observability &amp; Latency</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Targeting strict p99 response times under 20ms. Structured JSON logs, automated circuit breaking with
              fallback strategies, and synthetic alerting.
            </p>
          </div>

          {/* Highlight 3 */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 hover:shadow-sm transition-all duration-300 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                <GitBranch className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">Deterministic CI/CD</h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">GitOps Automation</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Declarative infrastructure configurations, ephemeral pull-request environments, reproducible multi-stage
              Docker builds, and safe progressive rollouts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
