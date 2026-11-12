import type { Metadata } from "next";
import Footer from "@/components/portfolio/Footer";
import Header from "@/components/portfolio/Header";
import ThemeProvider from "@/components/portfolio/ThemeProvider";

export const metadata: Metadata = {
  title: "Duong Nguyen | Fullstack & DevOps Engineer",
  description: "Portfolio of Duong Nguyen, Fullstack Developer and DevOps Engineer.",
};

export default function PortfolioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ThemeProvider>
      <div className="portfolio-theme bg-[#F8FAFC] dark:bg-[#0B0F17] font-body-md text-body-md text-slate-900 dark:text-slate-100 antialiased min-h-screen selection:bg-orange-500/20 selection:text-orange-600 transition-colors">
        <Header />
        {children}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
