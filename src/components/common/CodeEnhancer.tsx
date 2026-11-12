"use client";

import { useEffect } from "react";

// Language display name map
const LANG_LABELS: Record<string, string> = {
    yaml: "YAML",
    yml: "YAML",
    bash: "Bash",
    sh: "Shell",
    javascript: "JavaScript",
    js: "JavaScript",
    typescript: "TypeScript",
    ts: "TypeScript",
    python: "Python",
    py: "Python",
    go: "Go",
    rust: "Rust",
    java: "Java",
    json: "JSON",
    toml: "TOML",
    dockerfile: "Dockerfile",
    sql: "SQL",
    html: "HTML",
    css: "CSS",
    xml: "XML",
    markdown: "Markdown",
    md: "Markdown",
    jsx: "JSX",
    tsx: "TSX",
    text: "Text",
    plaintext: "Plain",
};

// File icon SVG per language family
function getLangIcon(lang: string): string {
    const lower = lang.toLowerCase();
    if (["yaml", "yml", "json", "toml", "xml"].includes(lower)) {
        return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`;
    }
    if (["bash", "sh", "shell"].includes(lower)) {
        return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;
    }
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
}

const COPY_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const CHECK_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

export default function CodeBlockEnhancer() {
    useEffect(() => {
        const enhanceCodeBlocks = () => {
            const codeBlocks = document.querySelectorAll<HTMLElement>("pre code");

            codeBlocks.forEach((code) => {
                const pre = code.parentElement as HTMLElement;
                if (!pre || pre.dataset.enhanced === "true") return;

                // TRÁNH LỒNG NHAU: Bỏ qua tuyệt đối nếu khối code đã có component bọc sẵn hoặc đã được format
                // This guards against code blocks already rendered by post.service.ts (marked renderer)
                if (
                    pre.dataset.enhanced === "true" ||
                    pre.closest("[data-code-block]") ||
                    pre.closest(".not-prose") ||
                    pre.parentElement?.classList.contains("not-prose") ||
                    pre.parentElement?.hasAttribute("data-code-block") ||
                    pre.parentElement?.querySelector(".copy-code-btn") ||
                    pre.parentElement?.closest("[data-code-block]") ||
                    pre.previousElementSibling?.querySelector?.(".copy-code-btn")
                ) {
                    pre.dataset.enhanced = "true";
                    return;
                }

                pre.dataset.enhanced = "true";

                // Extract language
                const langClass = Array.from(code.classList).find(c => c.startsWith("language-"));
                const rawLang = langClass ? langClass.replace("language-", "") : "";
                const displayLang = LANG_LABELS[rawLang.toLowerCase()] ?? rawLang.toUpperCase();

                // ── Wrap pre in a container div ──
                const wrapper = document.createElement("div");
                wrapper.className = "relative rounded-xl overflow-hidden border border-slate-700 shadow-none my-6 not-prose";
                wrapper.setAttribute("data-code-block", "true");
                pre.parentNode?.insertBefore(wrapper, pre);
                wrapper.appendChild(pre);

                // ── Code block header bar ──
                const header = document.createElement("div");
                header.className = [
                    "flex items-center justify-between",
                    "px-4 py-2",
                    "bg-slate-800 dark:bg-slate-900",
                    "border-b border-slate-700",
                ].join(" ");

                // Language badge (left)
                const langBadge = document.createElement("div");
                langBadge.className = "flex items-center gap-1.5 text-slate-400";
                langBadge.innerHTML = `
                    <span class="text-slate-500">${getLangIcon(rawLang)}</span>
                    <span style="font-size:11px;font-weight:700;letter-spacing:0.06em;font-family:ui-monospace,monospace;color:#94a3b8;">
                        ${displayLang || "CODE"}
                    </span>
                `;
                header.appendChild(langBadge);

                // Traffic lights (center decoration)
                const dots = document.createElement("div");
                dots.className = "flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2";
                dots.innerHTML = `
                    <span style="width:8px;height:8px;border-radius:50%;background:#ef4444;opacity:0.5;display:inline-block;"></span>
                    <span style="width:8px;height:8px;border-radius:50%;background:#f59e0b;opacity:0.5;display:inline-block;"></span>
                    <span style="width:8px;height:8px;border-radius:50%;background:#22c55e;opacity:0.5;display:inline-block;"></span>
                `;
                header.style.position = "relative";
                header.appendChild(dots);

                // Copy button (right)
                const copyBtn = document.createElement("button");
                copyBtn.className = [
                    "flex items-center gap-1.5",
                    "px-2.5 py-1",
                    "text-[11px] font-semibold",
                    "rounded-md",
                    "border border-slate-600/60",
                    "text-slate-400",
                    "bg-slate-700/40",
                    "hover:bg-slate-700 hover:text-slate-200 hover:border-slate-500",
                    "transition-all duration-150",
                    "active:scale-95",
                ].join(" ");
                copyBtn.innerHTML = `${COPY_ICON}<span>Copy</span>`;

                copyBtn.onclick = async () => {
                    const text = code.textContent ?? "";
                    try {
                        await navigator.clipboard.writeText(text);
                        copyBtn.innerHTML = `${CHECK_ICON}<span style="color:#4ade80">Copied!</span>`;
                        copyBtn.style.borderColor = "rgba(74,222,128,0.4)";
                        copyBtn.style.color = "#4ade80";
                        setTimeout(() => {
                            copyBtn.innerHTML = `${COPY_ICON}<span>Copy</span>`;
                            copyBtn.style.borderColor = "";
                            copyBtn.style.color = "";
                        }, 2000);
                    } catch {
                        const el = document.createElement("textarea");
                        el.value = text;
                        document.body.appendChild(el);
                        el.select();
                        document.execCommand("copy");
                        document.body.removeChild(el);
                    }
                };

                header.appendChild(copyBtn);
                wrapper.insertBefore(header, pre);

                // Style the pre element itself
                pre.style.margin = "0";
                pre.style.borderRadius = "0";
                pre.style.border = "none";
                pre.style.background = "#0f172a";
                pre.className = (pre.className ?? "")
                    .replace(/rounded-[^\s]*/g, "")
                    .replace(/border[^\s]*/g, "") + " !rounded-none !border-0";

                // Style the code element
                code.style.fontSize = "13px";
                code.style.lineHeight = "1.75";
                code.style.fontFamily = "ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, monospace";
            });
        };

        const timer = setTimeout(enhanceCodeBlocks, 100);

        const observer = new MutationObserver(() => {
            clearTimeout(timer);
            setTimeout(enhanceCodeBlocks, 50);
        });
        observer.observe(document.body, { childList: true, subtree: true });

        // Global listener for copy button in pre-rendered code blocks (post.service.ts)
        const handleGlobalCopy = async (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const btn = target.closest<HTMLButtonElement>(".copy-code-btn");
            if (!btn) return;

            const block = btn.closest("[data-code-block]") || btn.closest(".not-prose");
            const codeEl = block?.querySelector("code");
            const textToCopy = codeEl?.textContent || "";
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const span = btn.querySelector("span");
                if (span) {
                    const originalText = span.textContent;
                    span.textContent = "Copied!";
                    btn.style.color = "#4ade80";
                    setTimeout(() => {
                        span.textContent = originalText;
                        btn.style.color = "";
                    }, 2000);
                }
            } catch {
                // fallback
            }
        };

        document.addEventListener("click", handleGlobalCopy);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
            document.removeEventListener("click", handleGlobalCopy);
        };
    }, []);

    return null;
}
