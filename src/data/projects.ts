export type ProjectType = "bots" | "web";

export interface ProjectMeta {
    label: string;
    value: string;
}

export interface Project {
    name: string;
    lang: string;
    status: string;
    type: ProjectType;
    tag: string;
    tags: string[];
    url: string;
    desc: string;
    proof: string;
    meta: ProjectMeta[];
    footer: string;
    previewUrl?: string;
    previewBadge?: string;
}

export const projects: Project[] = [
    {
        name: "Leteshia",
        lang: "JavaScript",
        status: "side focus",
        type: "bots",
        tag: "Discord Bot",
        tags: ["Harmony Hub", "Discord.js", "Node.js"],
        url: "https://github.com/i46nScG/Leteshia",
        desc: "Custom admin and utility bot built specifically for the Harmony Hub Discord server.",
        proof: "Handles role-hierarchy edge cases, permission checks, and ticket flows cleanly without relying on a bunch of third-party bots.",
        meta: [
            { label: "Guild Target", value: "Harmony Hub" },
            { label: "Engine", value: "Discord.js" },
            { label: "Runtime", value: "Node.js Daemon" },
        ],
        footer: "Harmony Hub Operations • Gateway v10",
    },
    {
        name: "Reine",
        lang: "JavaScript",
        status: "current focus",
        type: "bots",
        tag: "Serverless Bot",
        tags: ["Cloudflare", "Workers", "HTTP"],
        url: "https://github.com/i46nScG/Reine",
        desc: "Lightweight serverless Discord bot running on Cloudflare Workers with raw HTTP Interactions.",
        proof: "Uses Ed25519 signature verification at the edge instead of keeping a WebSocket open—fast replies, zero idle server cost, and no cold starts.",
        meta: [
            { label: "Platform", value: "Cloudflare Workers" },
            { label: "Protocol", value: "HTTP Interactions" },
            { label: "Crypto", value: "Ed25519 Verify" },
        ],
        footer: "Global Edge Runtime • Zero Cold Starts",
    },
    {
        name: "Little Notes",
        lang: "TypeScript",
        status: "completed",
        type: "web",
        tag: "Web Tool",
        tags: ["Privacy", "Offline", "Local-First"],
        url: "https://github.com/i46nScG/Little-Notes",
        desc: "Simple local-first notes app with zero tracking, no accounts, and instant offline load.",
        proof: "Everything stays in your browser's local storage with zero external calls—just open the tab and write in pure TypeScript.",
        meta: [
            { label: "Storage", value: "Local Persistence" },
            { label: "Privacy", value: "100% Client-Side" },
            { label: "Frontend", value: "TypeScript & CSS" },
        ],
        footer: "Zero Telemetry • Offline-First Storage",
        previewUrl: "https://notes.is-local.org/",
        previewBadge: "check it out!",
    },
    {
        name: "Password Generator",
        lang: "JavaScript",
        status: "completed",
        type: "web",
        tag: "Web Tool",
        tags: ["Security", "Web Crypto", "Password"],
        url: "https://github.com/i46nScG/Password",
        desc: "Quick client-side password generator using the browser's Web Crypto API.",
        proof: "Uses crypto.getRandomValues for real randomness, works completely offline, and lets you tweak length and character sets with one-click copy.",
        meta: [
            { label: "Entropy", value: "Web Crypto API" },
            { label: "Security", value: "Zero Network Calls" },
            { label: "Frontend", value: "JavaScript & CSS" },
        ],
        footer: "100% Client-Side • Cryptographically Secure",
        previewUrl: "https://quickpasswd.vercel.app/",
        previewBadge: "need password?",
    },
];
