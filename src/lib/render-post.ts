import { generateHTML } from "@tiptap/html/server";
import * as cheerio from "cheerio";
import { codeToHtml } from "shiki";
import {
    extensions,
    headingToId,
    type TipTapDoc,
    type TipTapNode,
} from "./editor-extensions";

export interface TocItem {
    id: string;
    text: string;
    level: number;
}

export interface RenderedPostResult {
    html: string;
    toc: TocItem[];
}

function extractNodeText(node: TipTapNode): string {
    if (typeof node.text === "string") return node.text;
    if (Array.isArray(node.content)) {
        return node.content.map(extractNodeText).join("");
    }
    return "";
}

export function extractTocFromTipTap(doc: TipTapDoc): TocItem[] {
    const toc: TocItem[] = [];
    for (const node of doc.content || []) {
        if (node.type === "heading") {
            const level = Number(node.attrs?.level || 2);
            if (level === 2 || level === 3) {
                const text = extractNodeText(node).trim();
                const id = headingToId(text);
                if (text && id) {
                    toc.push({ id, text, level });
                }
            }
        }
    }
    return toc;
}

const LANG_LABELS: Record<string, string> = {
    yaml: "YAML",
    yml: "YAML",
    bash: "BASH",
    sh: "SHELL",
    ts: "TS",
    typescript: "TYPESCRIPT",
    js: "JS",
    javascript: "JAVASCRIPT",
    json: "JSON",
    sql: "SQL",
    python: "PYTHON",
    py: "PYTHON",
    go: "GO",
    rust: "RUST",
    html: "HTML",
    css: "CSS",
    dockerfile: "DOCKERFILE",
    plaintext: "TEXT",
};

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

async function highlightWithShiki(code: string, lang: string): Promise<string> {
    try {
        return await codeToHtml(code, {
            lang: lang || "text",
            theme: "github-dark",
        });
    } catch {
        return `<pre class="shiki github-dark" style="background-color:#0f172a;color:#e2e8f0"><code>${escapeHtml(code)}</code></pre>`;
    }
}

export async function renderTipTapToHtml(doc: TipTapDoc): Promise<string> {
    const rawHtml = generateHTML(doc, extensions);
    const $ = cheerio.load(rawHtml, null, false);

    const preNodes = $("pre").toArray();
    for (const preEl of preNodes) {
        const $pre = $(preEl);
        const $code = $pre.find("code").first();
        const classAttr = $code.attr("class") || "";
        const langMatch = classAttr.match(/language-([a-zA-Z0-9_-]+)/);
        const rawLang = (langMatch?.[1] || "plaintext").toLowerCase();
        const displayLang = LANG_LABELS[rawLang] || rawLang.toUpperCase();
        const codeText = $code.text();

        const shikiHtml = await highlightWithShiki(codeText, rawLang);

        const wrapped = `
        <div class="rounded-xl border border-slate-700 bg-[#0f172a] text-slate-100 overflow-hidden my-6 not-prose" data-code-block="true">
            <div class="bg-slate-800/80 px-4 py-2.5 flex justify-between items-center text-xs font-mono text-slate-300 border-b border-slate-700 select-none">
                <div class="flex items-center gap-2.5">
                    <div class="flex items-center gap-1.5 opacity-80">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                    </div>
                    <span class="font-bold tracking-wider text-[11px] text-slate-300 ml-1 font-mono">${displayLang}</span>
                </div>
                <button type="button" data-copy-code="true" class="copy-code-btn hover:bg-slate-700 px-2.5 py-1 rounded transition-colors text-slate-300 hover:text-white flex items-center gap-1.5 text-xs font-mono cursor-pointer">
                    <span>Copy</span>
                </button>
            </div>
            <div class="p-4 font-mono text-sm leading-relaxed overflow-x-auto bg-[#0f172a] [&>pre]:!bg-transparent [&>pre]:!p-0 [&>pre]:!m-0">
                ${shikiHtml}
            </div>
        </div>`;

        $pre.replaceWith(wrapped);
    }

    // Sanitize HTML safely (strips scripts, event handlers, javascript: URLs)
    const $clean = cheerio.load($.html(), null, false);
    $clean("script, iframe, object, embed, form, input, textarea, select, style").remove();
    $clean("*").each((_, el) => {
        if (el.type !== "tag") return;
        const attribs = el.attribs || {};
        for (const attr of Object.keys(attribs)) {
            const lowerAttr = attr.toLowerCase();
            const val = attribs[attr] || "";
            if (lowerAttr.startsWith("on")) {
                $clean(el).removeAttr(attr);
            } else if (
                (lowerAttr === "href" || lowerAttr === "src") &&
                /^\s*(javascript|vbscript|data:text\/html):/i.test(val)
            ) {
                $clean(el).removeAttr(attr);
            }
        }
    });

    return $clean.html();
}

export async function renderPost(doc: TipTapDoc): Promise<RenderedPostResult> {
    const [html, toc] = await Promise.all([
        renderTipTapToHtml(doc),
        Promise.resolve(extractTocFromTipTap(doc)),
    ]);
    return { html, toc };
}

