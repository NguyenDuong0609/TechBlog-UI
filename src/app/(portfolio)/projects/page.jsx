'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Github, Terminal, ArrowRight, ExternalLink, X, Activity, ShieldCheck, Layers, GitBranch } from 'lucide-react';

const projectData = [
  {
    id: 1,
    category: 'backend',
    title: 'E-commerce Platform',
    description: 'E-commerce platform with modular service structure, transactional consistency, and containerized Docker workflow. Built with domain separation and optimized indexing.',
    terminalType: 'laravel://ecommerce-cluster',
    tooltipText: 'Runtime: PHP 8.2 FPM • Docker Compose Managed',
    terminalTitle: 'Laravel API Core',
    terminalBadge: 'Dockerized',
    terminalLeftLabel: 'Frontend',
    terminalLeftValue: 'Vue.js SPA',
    terminalLeftSub: 'Reactive Store',
    terminalRightLabel: 'Database',
    terminalRightValue: 'MySQL InnoDB',
    terminalRightSub: 'ACID Transactions',
    badgeText: 'Backend',
    statusText: 'Production Ready',
    techStack: ['Laravel', 'Vue.js', 'MySQL', 'Docker'],
    colors: {
      dot: 'bg-orange-500',
      badgeBg: 'bg-orange-500/20',
      badgeText: 'text-orange-300',
      mainBadgeBg: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20',
    },
    githubUrl: 'https://github.com',
    caseStudy: {
      challenge: 'Xử lý đợt flash-sale với lượng traffic đột biến, ngăn chặn triệt để overselling qua cơ chế Pessimistic Locking, đồng thời duy trì độ trễ phản hồi API giỏ hàng và thanh toán dưới 20ms mà không làm nghẽn database quan hệ.',
      architecture: {
        title: 'Decoupled Service & High-Concurrency Transaction Flow',
        flowSteps: [
          { name: 'Vue.js Client', role: 'SPA / Pinia Store' },
          { name: 'Nginx Gateway', role: 'Reverse Proxy & SSL' },
          { name: 'Laravel API', role: 'Stateless PHP 8.2 FPM' },
          { name: 'Redis Cache & Queue', role: 'Session & Asynchronous Jobs' },
          { name: 'MySQL InnoDB', role: 'Master-Slave Replication' }
        ],
        topology: 'Client ➔ Nginx Proxy ➔ Laravel API (Docker) ➔ Redis Cache ➔ MySQL Master/Replica'
      },
      metrics: [
        { label: 'Latency p99', value: '< 18ms', sub: 'Pessimistic lock optimized' },
        { label: 'Throughput', value: '3,200+ RPS', sub: 'Benchmarked with k6 load tests' },
        { label: 'Rollout CI/CD', value: '3.2 phút', sub: 'GitLab CI Docker automated' }
      ]
    }
  },
  {
    id: 2,
    category: 'fullstack',
    title: 'Technical Engineering Blog',
    description: 'Developer publishing platform with server-rendered Next.js interface, Express API, MongoDB datastore, and Docker containerization.',
    terminalType: 'tech-blog://next-express-mongo',
    tooltipText: 'Node.js SSR • ReplicaSet Operational',
    terminalTitle: 'SSR Publishing',
    terminalBadge: 'Next.js SSR',
    terminalLeftLabel: 'API Service',
    terminalLeftValue: 'Express.js REST',
    terminalLeftSub: 'JWT + RBAC',
    terminalRightLabel: 'Datastore',
    terminalRightValue: 'MongoDB Replica',
    terminalRightSub: 'Text Indexing',
    badgeText: 'Full Stack',
    statusText: 'Live',
    techStack: ['Express.js', 'Next.js', 'MongoDB', 'Docker'],
    colors: {
      dot: 'bg-blue-500',
      badgeBg: 'bg-blue-500/20',
      badgeText: 'text-blue-300',
      mainBadgeBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20',
    },
    githubUrl: 'https://github.com',
    caseStudy: {
      challenge: 'Nền tảng blog công nghệ đòi hỏi chỉ số Core Web Vitals tuyệt đối, tối ưu hóa SEO với Server-Side Rendering (SSR), đồng thời bảo vệ hệ thống trước tấn công crawler/scraping và đảm bảo thời gian tải trang chứa nhiều sơ đồ kiến trúc phức tạp dưới 0.5s.',
      architecture: {
        title: 'Edge Caching & Hybrid SSR Data Pipeline',
        flowSteps: [
          { name: 'Edge CDN', role: 'Static Asset Caching' },
          { name: 'Next.js Frontend', role: 'Server Components & SSR' },
          { name: 'Express.js API', role: 'JWT Auth & Markdown Parser' },
          { name: 'MongoDB ReplicaSet', role: 'Text Indexing & Aggregation' }
        ],
        topology: 'Cloudflare CDN ➔ Next.js SSR ➔ Express REST Gateway ➔ MongoDB ReplicaSet'
      },
      metrics: [
        { label: 'Latency p99', value: '< 15ms', sub: 'Compound query indexing' },
        { label: 'Throughput', value: '4,000+ RPS', sub: 'Edge cache hit ratio 91%' },
        { label: 'Lighthouse Score', value: '98 / 100', sub: 'Performance & SEO rated' }
      ]
    }
  },
  {
    id: 3,
    category: 'devops',
    title: 'Production Kubernetes Cluster',
    description: 'High-availability bare-metal 3-node cluster with HAProxy LB, Rancher console, Helm automated deployments, NFS storage, and ELK stack.',
    terminalType: 'k8s://baremetal-ha-cluster',
    tooltipText: 'Cluster ID: prod-k8s-01 • HAProxy Ingress Ready',
    terminalTitle: 'Kubeadm (1M + 2W)',
    terminalBadge: 'HAProxy LB',
    terminalLeftLabel: 'Management',
    terminalLeftValue: 'Rancher + Helm',
    terminalLeftSub: 'Ingress NGINX',
    terminalRightLabel: 'Observability',
    terminalRightValue: 'Prom + Grafana',
    terminalRightSub: 'ELK Stack + NFS',
    badgeText: 'DevOps',
    statusText: 'In Production',
    techStack: ['Kubeadm', 'HAProxy', 'Helm', 'NFS', 'Prometheus', 'Grafana', 'ELK'],
    colors: {
      dot: 'bg-emerald-500',
      badgeBg: 'bg-emerald-500/20',
      badgeText: 'text-emerald-300',
      mainBadgeBg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    },
    githubUrl: 'https://github.com',
    caseStudy: {
      challenge: 'Triển khai cụm Kubernetes bare-metal tự quản (self-hosted) đảm bảo khả năng chịu lỗi cao (High Availability), tự động tái khởi động pod khi node worker down, zero-downtime rolling updates và thu thập logs/metrics toàn diện.',
      architecture: {
        title: 'Bare-Metal High-Availability Kubernetes Topology',
        flowSteps: [
          { name: 'HAProxy VIP', role: 'Layer 4/7 Load Balancing & Healthchecks' },
          { name: 'Ingress NGINX', role: 'Traffic Routing & TLS Termination' },
          { name: 'K8s Worker Pods', role: 'Stateless Application Deployments' },
          { name: 'Longhorn / NFS', role: 'StatefulSet Persistent Volume Claims' }
        ],
        topology: 'HAProxy ➔ K8s Ingress ➔ Pods ➔ StatefulSet Storage / Database'
      },
      metrics: [
        { label: 'Latency p99', value: '< 20ms', sub: 'HAProxy keep-alive tuned' },
        { label: 'Throughput', value: '2,500+ RPS', sub: 'High concurrency stress tested' },
        { label: 'Thời gian Rollout CI/CD', value: '4.5 phút', sub: 'Giảm từ 25m với ArgoCD GitOps' }
      ]
    }
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCaseStudy(null);
      }
    };
    if (selectedCaseStudy) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCaseStudy]);

  const filteredProjects = projectData.filter(project => {
    return filter === 'all' || project.category === filter;
  });

  return (
    <div className="w-full pt-20 bg-slate-50 dark:bg-[#0B0F17] transition-colors">
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 md:py-16 w-full flex flex-col items-center min-h-screen">
        {/* Title & Subtitle Intro */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              My Projects
            </h1>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Architectural blueprints, zero-trust infrastructure, and scalable backend distributed systems engineered by Dương Nguyễn.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex items-center p-1 bg-white dark:bg-slate-900/90 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm gap-1 overflow-x-auto max-w-full">
            <button
              onClick={() => setFilter('all')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                filter === 'all'
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              type="button"
            >
              All Projects <span className="ml-1 opacity-80 font-mono text-[11px]">({projectData.length})</span>
            </button>
            <button
              onClick={() => setFilter('backend')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                filter === 'backend'
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              type="button"
            >
              Backend <span className="ml-1 opacity-80 font-mono text-[11px]">(1)</span>
            </button>
            <button
              onClick={() => setFilter('fullstack')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                filter === 'fullstack'
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              type="button"
            >
              Full Stack <span className="ml-1 opacity-80 font-mono text-[11px]">(1)</span>
            </button>
            <button
              onClick={() => setFilter('devops')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                filter === 'devops'
                  ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              type="button"
            >
              DevOps &amp; Infra <span className="ml-1 opacity-80 font-mono text-[11px]">(1)</span>
            </button>
          </div>
        </div>

        {/* Portfolio 3-Column Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full items-stretch">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                key={project.id}
                className="group flex flex-col justify-between bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:hover:border-slate-700 transition-all duration-300"
              >
                <div>
                  {/* Dark Terminal Header with Interactive Tooltip */}
                  <div className="bg-[#0D1117] border border-slate-800/80 rounded-xl p-4 mb-5 text-slate-100 shadow-inner">
                    <div className="relative group/term">
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-white/10 hover:bg-slate-800/60 -mx-3 px-3 -mt-1 pt-1.5 rounded-t-lg transition-colors cursor-help">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 group-hover/term:text-slate-200 transition-colors">
                          {project.terminalType}
                        </span>
                      </div>

                      {/* Tooltip Kỹ Thuật Sắc Nét */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 pointer-events-none group-hover/term:opacity-100 transition-all duration-200 z-30 whitespace-nowrap bg-slate-900 text-slate-200 border border-slate-700 font-mono text-[11px] px-2.5 py-1 rounded shadow-lg shadow-black/50 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>{project.tooltipText}</span>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 border-b border-r border-slate-700 rotate-45"></div>
                      </div>
                    </div>

                    <div className="space-y-3 font-mono">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${project.colors.dot}`}></span>
                          <span className="font-semibold text-white text-xs">{project.terminalTitle}</span>
                        </div>
                        <span className={`${project.colors.badgeBg} ${project.colors.badgeText} px-2 py-0.5 rounded text-[10px] tracking-wide font-mono`}>
                          {project.terminalBadge}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="text-slate-400 block text-[10px] uppercase font-mono">{project.terminalLeftLabel}</span>
                          <span className="text-white font-medium">{project.terminalLeftValue}</span>
                          <span className="text-white/40 block text-[9px] font-mono">{project.terminalLeftSub}</span>
                        </div>
                        <div className="bg-white/5 p-2 rounded-lg border border-white/5">
                          <span className="text-slate-400 block text-[10px] uppercase font-mono">{project.terminalRightLabel}</span>
                          <span className="text-white font-medium">{project.terminalRightValue}</span>
                          <span className="text-white/40 block text-[9px] font-mono">{project.terminalRightSub}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Metadata Tags with Status Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`${project.colors.mainBadgeBg} px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider`}>
                      {project.badgeText}
                    </span>

                    {/* Status Badge with crisp contrast */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      <span>{project.statusText}</span>
                    </div>
                  </div>

                  {/* Title & Narrative */}
                  <h2 className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 mb-2 group-hover:text-orange-500 transition-colors duration-200">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.map(tech => (
                      <span
                        key={tech}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 px-2 py-0.5 rounded-md text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 mt-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-all shadow-sm shadow-orange-500/20 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Case Study</span>
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Infrastructure Open-Source Callout Ribbon */}
        <div className="w-full mt-12 bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
              <Terminal className="w-6 h-6 text-orange-500" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Looking for raw infrastructure code?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Check out open-source Terraform templates, Helm charts, and custom Kubernetes operators on GitHub.
              </p>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md shadow-orange-500/25 shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>Browse GitHub Repos</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MODAL CASE STUDY KIẾN TRÚC DỮ LIỆU & GIẢI PHÁP HỆ THỐNG
      ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`${selectedCaseStudy.colors.mainBadgeBg} px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase`}>
                        {selectedCaseStudy.badgeText}
                      </span>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {selectedCaseStudy.terminalType}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                      {selectedCaseStudy.title} — Architectural Case Study
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(null)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
                  aria-label="Close Case Study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body Content (Scrollable) */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
                {/* 1. Bối cảnh & Thách thức (Challenge) */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
                    <ShieldCheck className="w-4 h-4 text-orange-500" />
                    <span>1. Bối cảnh &amp; Thách thức kỹ thuật (The Challenge)</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedCaseStudy.caseStudy.challenge}
                  </div>
                </div>

                {/* 2. Kiến trúc Kỹ thuật (System Architecture & Data Flow) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
                    <Layers className="w-4 h-4 text-blue-500" />
                    <span>2. Kiến trúc Kỹ thuật &amp; Luồng dữ liệu (System Architecture)</span>
                  </div>
                  
                  {/* Flow Topology Visual Box */}
                  <div className="bg-[#0D1117] border border-slate-800 rounded-xl p-4 text-slate-100 shadow-inner">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10 text-xs font-mono text-slate-400">
                      <span>DATA FLOW TOPOLOGY</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Active Pipeline
                      </span>
                    </div>

                    {/* Step Cards with Connecting Flow */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 font-mono text-xs">
                      {selectedCaseStudy.caseStudy.architecture.flowSteps.map((step, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/10 rounded-lg p-2.5 flex flex-col justify-between">
                          <div>
                            <div className="text-[10px] text-orange-400 font-semibold mb-1">
                              STAGE 0{idx + 1}
                            </div>
                            <div className="font-bold text-white text-xs mb-1">{step.name}</div>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-2">{step.role}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                      <span className="text-orange-400 font-semibold">Topology:</span>
                      <span className="text-slate-300 overflow-x-auto whitespace-nowrap">
                        {selectedCaseStudy.caseStudy.architecture.topology}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Kết quả đo lường thực tế (Key Metrics) */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    <span>3. Kết quả đo lường thực tế (Key Performance Metrics)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedCaseStudy.caseStudy.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between"
                      >
                        <span className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </span>
                        <div className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 my-1">
                          {metric.value}
                        </div>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {metric.sub}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 sm:p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Đóng (Close)
                </button>
                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedCaseStudy.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-all shadow-sm shadow-orange-500/20"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-80" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
