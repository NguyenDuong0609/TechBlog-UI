"use client";

import { useEffect } from "react";

export default function TipTapCodeCopy() {
    useEffect(() => {
        const handleClick = async (event: MouseEvent) => {
            const target = event.target as HTMLElement | null;
            const btn = target?.closest<HTMLButtonElement>("[data-copy-code='true']");
            if (!btn) return;

            const block = btn.closest("[data-code-block='true']");
            const codeText = block?.querySelector("code")?.textContent || "";
            if (!codeText) return;

            try {
                await navigator.clipboard.writeText(codeText);
                const label = btn.querySelector("span");
                if (label) {
                    const prev = label.textContent || "Copy";
                    label.textContent = "Đã copy";
                    setTimeout(() => {
                        label.textContent = prev;
                    }, 2000);
                }
            } catch {
                // Ignore clipboard errors in restricted contexts
            }
        };

        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);

    return null;
}

