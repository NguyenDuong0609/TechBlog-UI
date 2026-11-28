import StarterKit from "@tiptap/starter-kit";
import Heading from "@tiptap/extension-heading";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { mergeAttributes } from "@tiptap/core";
import { createLowlight, common } from "lowlight";

export interface TipTapNode {
    type: string;
    attrs?: Record<string, unknown>;
    content?: TipTapNode[];
    marks?: Array<{ type: string; attrs?: Record<string, unknown> }>;
    text?: string;
}

export interface TipTapDoc {
    type: "doc";
    content: TipTapNode[];
}

export function headingToId(text: string): string {
    return (text || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
}

const HeadingWithId = Heading.extend({
    renderHTML({ node, HTMLAttributes }) {
        const hasLevel = this.options.levels.includes(node.attrs.level);
        const level = hasLevel ? node.attrs.level : this.options.levels[0];
        const attrs = mergeAttributes(this.options.HTMLAttributes, HTMLAttributes);
        if (level === 2 || level === 3) {
            const id = headingToId(node.textContent || "");
            if (id) attrs.id = id;
        }
        return [`h${level}`, attrs, 0];
    },
});

const lowlight = createLowlight(common);

export const extensions = [
    StarterKit.configure({
        codeBlock: false,
        heading: false,
    }),
    HeadingWithId.configure({
        levels: [1, 2, 3],
    }),
    CodeBlockLowlight.configure({
        lowlight,
        defaultLanguage: "plaintext",
    }),
    Link.configure({
        openOnClick: false,
        HTMLAttributes: {
            class: "text-blue-600 dark:text-blue-400 underline hover:opacity-80",
        },
    }),
    Image.configure({
        HTMLAttributes: {
            class: "rounded-xl max-w-full h-auto my-6",
        },
    }),
    Placeholder.configure({
        placeholder: "Bắt đầu viết nội dung...",
    }),
];

