'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, ExternalLink, Server, ShieldCheck, Activity, Zap } from 'lucide-react';

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState('Job Opportunity');

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText('duong.nguyen@email.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);

    // Simulate network transmission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
      }, 6000);

      e.target.reset();
      setSelectedPurpose('Job Opportunity');
    }, 1000);
  };

  return (
    <section id="contact" className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* ═══════════════════════════════════════════════
            LEFT COLUMN: Context, Direct Channels, Cluster State
        ═══════════════════════════════════════════════ */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            {/* Header Intro */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-0.5 bg-orange-500 rounded-full inline-block"></span>
                <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-wider">
                  SAY HELLO
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-3">
                Let&apos;s Work Together<span className="text-orange-500">.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                I am always open to discussing new projects, backend architecture, cloud infrastructure &amp; DevOps automation, or opportunities to be part of your engineering vision.
              </p>
            </div>

            {/* Direct Channels Cards */}
            <div className="flex flex-col gap-3">
              {/* Email Item */}
              <div className="group flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-orange-500/40 transition-all duration-200">
                <div className="flex items-center gap-3.5 min-w-0 pr-2">
                  <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">Email Address</span>
                    <a
                      href="mailto:duong.nguyen@email.com"
                      className="text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-orange-500 transition-colors break-all"
                    >
                      duong.nguyen@email.com
                    </a>
                  </div>
                </div>

                {/* Actions: Copy & Mailto */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer active:scale-95 shadow-xs"
                    title="Sao chép email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  <a
                    href="mailto:duong.nguyen@email.com"
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-orange-50 hover:text-orange-500 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all"
                    title="Gửi email"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Phone & Location Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Phone Item */}
                <a
                  className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-orange-500/40 transition-all duration-200"
                  href="tel:+84988776655"
                >
                  <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">Phone / Zalo</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      +84 (0) 988 776 655
                    </span>
                  </div>
                </a>

                {/* Location Item */}
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
                  <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">Location</span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Hanoi, Vietnam
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── High-Tech Topology Cluster Card (Pixel-Perfect) ── */}
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs p-5 w-full mt-4"
            style={{ borderRadius: '16px' }}
          >
            {/* 1. Header: Cluster State & Region */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-slate-700 dark:text-slate-300">
                  CLUSTER STATE: OPERATIONAL
                </span>
              </div>
              <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                k8s-ap-southeast-1
              </span>
            </div>

            {/* 2. Middle Top: HAProxy Ingress Gateway (Card chữ nhật rounded-xl, KHÔNG rounded-full) */}
            <div
              className="mt-3.5 p-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200/90 dark:border-slate-800/80 flex items-center justify-between"
              style={{ borderRadius: '12px' }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0"
                  style={{ borderRadius: '8px' }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">HAProxy Ingress Gateway</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    VIP: 10.0.0.100 <span className="mx-1">•</span> SSL Terminated, 0.4ms lat
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                200 OK
              </span>
            </div>

            {/* 3. Middle Bottom: 2 Worker Nodes (Grid 2 cột, rounded-xl) */}
            <div className="mt-3 grid grid-cols-2 gap-3">
              {/* Worker 01 */}
              <div
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200/90 dark:border-slate-800/80 flex flex-col justify-between"
                style={{ borderRadius: '12px' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">k8s-worker-01</span>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Ready</span>
                </div>
                
                <div className="space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Pods:</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">12/16</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CPU Load:</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">28%</span>
                  </div>
                </div>
                
                {/* Progress Bar sắc nét */}
                <div className="mt-2.5 w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '28%' }}></div>
                </div>
              </div>

              {/* Worker 02 */}
              <div
                className="p-3 rounded-xl bg-slate-50 dark:bg-[#0D1117] border border-slate-200/90 dark:border-slate-800/80 flex flex-col justify-between"
                style={{ borderRadius: '12px' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">k8s-worker-02</span>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">Ready</span>
                </div>
                
                <div className="space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Pods:</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">10/16</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CPU Load:</span>
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-300">22%</span>
                  </div>
                </div>
                
                {/* Progress Bar sắc nét */}
                <div className="mt-2.5 w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: '22%' }}></div>
                </div>
              </div>
            </div>

            {/* 4. Footer: Uptime & Monitoring */}
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                <span className="text-amber-500">⚡</span> Uptime: 99.99%
              </div>
              <div className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                Prometheus + Grafana Live
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════
            RIGHT COLUMN: Interactive Contact Form
        ═══════════════════════════════════════════════ */}
        <div className="lg:col-span-6 flex flex-col h-full">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between h-full">
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Send a Message
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Fill out the details below and I will get back to you within 24 hours.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleFormSubmit}>
                {/* Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300" htmlFor="contact-name">
                      Your Name *
                    </label>
                    <input
                      className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white dark:focus:bg-slate-950 transition-all"
                      id="contact-name"
                      name="name"
                      placeholder="Alex Morgan"
                      required
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300" htmlFor="contact-email">
                      Your Email *
                    </label>
                    <input
                      className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white dark:focus:bg-slate-950 transition-all"
                      id="contact-email"
                      name="email"
                      placeholder="alex@company.io"
                      required
                      type="email"
                    />
                  </div>
                </div>

                {/* Inquiry Purpose Pills */}
                <div className="space-y-2">
                  <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 block">
                    Inquiry Purpose
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {['Job Opportunity', 'Freelance Project', 'Technical Chat'].map((purpose) => {
                      const isSelected = selectedPurpose === purpose;
                      return (
                        <button
                          key={purpose}
                          type="button"
                          onClick={() => setSelectedPurpose(purpose)}
                          className={`h-10 px-3 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            isSelected
                              ? 'bg-orange-500 text-white font-semibold shadow-sm shadow-orange-500/20'
                              : 'bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-orange-500'}`}></span>
                          <span className="truncate">{purpose}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message Area */}
                <div className="flex flex-col space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300" htmlFor="contact-message">
                      Message or Project Scope *
                    </label>
                    <span className="text-[11px] font-mono text-slate-400">Markdown supported</span>
                  </div>
                  <textarea
                    className="w-full p-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:bg-white dark:focus:bg-slate-950 transition-all resize-y min-h-[120px]"
                    id="contact-message"
                    name="message"
                    placeholder="Type your message or project requirements here..."
                    required
                    rows={4}
                  ></textarea>
                </div>

                {/* Feedback Notification Box */}
                {isSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 text-emerald-800 dark:text-emerald-300 transition-all flex items-center gap-2.5 text-xs font-medium">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <p>Message transmitted successfully! I will reply to your email shortly.</p>
                  </div>
                )}

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    className={`inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-200 cursor-pointer active:scale-95 w-full sm:w-auto ${
                      isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                    }`}
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block"></span>
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Technical SLA Guarantee Footer */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-500" />
                <span>PGP / Encrypted Mail Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Avg Response: &lt; 4 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;