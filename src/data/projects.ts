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
        desc: "Specialized operations and administrative bot engineered exclusively for the Harmony Hub community.",
        proof: "Overcame role-hierarchy race conditions by structuring atomic permission checks and custom ticket dispatch routines, automating server management without third-party bot dependencies.",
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
        desc: "Lightweight, serverless Discord bot running natively on Cloudflare Workers using raw HTTP Interactions.",
        proof: "Replaced persistent WebSocket connections with cryptographic Ed25519 signature verification at the edge. Achieved sub-20ms interaction latency with zero idle server cost and no cold starts.",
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
        desc: "Minimalist, local-first note application prioritizing privacy, zero telemetry, and instant responsiveness.",
        proof: "Built around client-side local persistence without external tracking or servers. Delivers 0ms offline interaction speed with reactive DOM state updates written in pure TypeScript.",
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
        desc: "Fast, client-side password generator delivering cryptographically secure randomized credentials.",
        proof: "Engineered with the Web Crypto API (crypto.getRandomValues) for unbiased entropy. Operates entirely offline with configurable character sets, length parameters, and instant clipboard export.",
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
