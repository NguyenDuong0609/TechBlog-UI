'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const projectData = [
  {
    image: '/work/project-1.jpg',
    category: 'LARAVEL & VUE',
    title: 'E-commerce Web Application',
    description: 'Fullstack web application with Laravel REST API, Vue.js reactive storefront, MySQL relational database, and Docker containerized production setup.',
    tags: ['Laravel', 'Vue.js', 'Docker', 'MySQL'],
    link: '/projects',
    badge: 'DEPLOYED'
  },
  {
    image: '/work/k8s-diagram.png',
    category: 'K8S & INFRA',
    title: 'Kubernetes Production Cluster',
    description: 'Self-hosted 3-node K8s environment with HAProxy high availability, Helm chart releases, and Prometheus/Grafana real-time metrics telemetry.',
    tags: ['Kubeadm', 'HAProxy', 'Helm', 'Prometheus'],
    link: '/projects',
    badge: '99.99% UPTIME'
  },
  {
    image: '/work/realtime-chat.png',
    category: 'REACT & NODE',
    title: 'Real-time Chat Application',
    description: 'Scalable WebSocket-based chat system with React frontend and Node.js backend. Features typing indicators and read receipts.',
    tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    link: '/projects',
    badge: 'SCALABLE'
  },
  {
    image: '/work/gitops-pipeline.png',
    category: 'CI/CD & AUTOMATION',
    title: 'GitOps Pipeline Automation',
    description: 'End-to-end automated pipeline using GitLab CI, ArgoCD for Kubernetes deployments, and automated testing strategies.',
    tags: ['GitLab CI', 'ArgoCD', 'Bash', 'Docker'],
    link: '/projects',
    badge: 'AUTOMATED'
  }
];

const Work = () => {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="projects" className="w-full bg-slate-100/60 dark:bg-slate-900/40 py-16 lg:py-24 border-y border-slate-200 dark:border-slate-800 transition-colors scroll-mt-20">
      <div id="work" className="-mt-20 pt-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Title & CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                Latest Projects
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Selected real-world architectures, cloud labs, and backend implementations engineered for maximum
              resilience and uptime.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-700 text-white font-medium text-xs md:text-sm transition-all shadow-sm shadow-orange-600/25 shrink-0"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Swiper Carousel */}
        <div className="relative w-full">
          <Swiper
            slidesPerView={1}
            slidesPerGroup={1}
            breakpoints={{
              1024: { slidesPerView: 2, spaceBetween: 32 }
            }}
            spaceBetween={24}
            className="w-full !pb-6"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveSlide(swiper.snapIndex);
            }}
            onSlideChange={(swiper) => setActiveSlide(swiper.snapIndex)}
            onBreakpoint={(swiper) => setActiveSlide(swiper.snapIndex)}
          >
            {projectData.map((project, index) => (
              <SwiperSlide key={index}>
                <div className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col h-full">
                  {/* Mockup Container with Crisp Border bottom */}
                  <div className="relative w-full aspect-[1.79] overflow-hidden bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={project.image}
                    />
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-white font-mono text-[11px] font-semibold border border-white/10">
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      {project.category}
                    </div>
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-emerald-400 font-mono text-[11px] font-semibold border border-white/10">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {project.badge}
                    </div>
                  </div>

                  {/* Text Information Container */}
                  <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-2 group-hover:text-orange-500 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between mt-auto">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={project.link}
                        className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-orange-500 hover:text-white dark:hover:bg-orange-500 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 transition-colors shrink-0 shadow-sm"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center items-center gap-2 pt-3" aria-label="Project carousel pages">
            {[0, 1, 2].map((slide) => (
              <button
                key={slide}
                type="button"
                aria-label={`Go to project slide ${slide + 1}`}
                aria-current={activeSlide === slide ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === slide
                    ? 'w-6 bg-orange-500'
                    : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
                onClick={() => swiperRef.current?.slideTo(slide)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
