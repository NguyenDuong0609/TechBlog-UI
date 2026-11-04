"use client";

import { Button } from "@/components/ui/button";
import { Zap, Flame, Star, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const filterTabs = [
    { id: "newest", label: "Mới nhất", icon: Zap },
    { id: "trending", label: "Trending", icon: Flame },
    { id: "editors", label: "Editors' Choice", icon: Star },
    { id: "hot", label: "Nổi bật", icon: Crown },
];

export default function CategoryFilters() {
    const [activeTab, setActiveTab] = useState("newest");

    return (
        <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <Button
                        key={tab.id}
                        variant={isActive ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "h-9 px-4 rounded-lg text-[13px] font-semibold transition-all gap-2 whitespace-nowrap",
                            isActive
                                ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/95"
                                : "text-neutral-500 dark:text-neutral-400 hover:bg-secondary/60 hover:text-foreground border-transparent"
                        )}
                    >
                        <tab.icon className="h-3.5 w-3.5" />
                        {tab.label}
                    </Button>
                );
            })}
        </div>
    );
}
