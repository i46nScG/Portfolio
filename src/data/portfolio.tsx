import type { ReactNode } from "react";
import { AudioLines, Code2, Gamepad2, Sparkles, UserRound, type LucideIcon } from "lucide-react";

export type SectionId = "home" | "about" | "interests" | "projects" | "now";

export interface SectionItem {
    id: SectionId;
    label: string;
    icon: LucideIcon;
    number: string;
}

export interface SectionContent {
    eyebrow: string;
    title: ReactNode;
    description: string;
    footer: string;
}

export interface ProjectItem {
    name: string;
    type: string;
    status: string;
}

export const CONTACT_EMAIL = "tokioshy@pm.me";

export const sections: SectionItem[] = [
    { id: "home", label: "HOME", icon: Sparkles, number: "00" },
    { id: "about", label: "ABOUT", icon: UserRound, number: "01" },
    { id: "interests", label: "INTERESTS", icon: Gamepad2, number: "02" },
    { id: "projects", label: "PROJECTS", icon: Code2, number: "03" },
    { id: "now", label: "NOW", icon: AudioLines, number: "04" },
];

export const content: Record<SectionId, SectionContent> = {
    home: {
        eyebrow: "A DIGITAL SPACE / 000",
        title: (
            <>
                Not a portfolio.
                <br />
                <span>A little universe.</span>
            </>
        ),
        description:
            "A collection of thoughts, experiments, interests, and things that make me, me.",
        footer: "WELCOME TO MY CORNER OF THE INTERNET.",
    },
    about: {
        eyebrow: "A HUMAN / 001",
        title: (
            <>
                Somewhere
                <br />
                between <span>curiosity</span>
                <br />
                and chaos.
            </>
        ),
        description:
            "Hey hoy, it's me! I'm Tokioshy. I enjoy making things, exploring ideas, and occasionally breaking things just to understand how they work.",
        footer: "STILL FIGURING THINGS OUT.",
    },
    interests: {
        eyebrow: "PERSONAL INTERESTS / 002",
        title: (
            <>
                Things that
                <br />
                <span>keep me</span>
                <br />
                interested.
            </>
        ),
        description:
            "Programming, gaming, digital design, music, fictional worlds, and all the little rabbit holes I fall into. And of couse, Anime.",
        footer: "CURIOSITY HAS NO FINISH LINE.",
    },
    projects: {
        eyebrow: "SIDE QUESTS / 003",
        title: (
            <>
                Ideas become
                <br />
                <span>something.</span>
            </>
        ),
        description:
            "Little experiments, personal projects, Discord bots, web applications, and things built simply because I wanted to.",
        footer: "BUILT FOR FUN. LEARNED BY DOING.",
    },
    now: {
        eyebrow: "CURRENT FREQUENCY / 004",
        title: (
            <>
                Currently
                <br />
                <span>in progress.</span>
            </>
        ),
        description:
            "Exploring web development, improving my design sense, experimenting with new ideas, and finding interesting things to create.",
        footer: "THE STORY IS STILL RUNNING.",
    },
};

export const interests: readonly [string, string, string][] = [
    ["01", "Programming", "Building things with code"],
    ["02", "Gaming", "Getting lost in other worlds"],
    ["03", "Design", "Exploring visual experiences"],
    ["04", "Music", "A soundtrack for everything"],
    ["05", "Anime", "Stories unbound by reality"],
];

export const projects: ProjectItem[] = [
    { name: "Reine", type: "Serverless Discord bot", status: "ONGOING" },
    {
        name: "Gateway",
        type: "Custom Discord gateway client",
        status: "EXPERIMENT",
    },
    { name: "Personal Web", type: "Digital playground", status: "EVOLVING" },
];
