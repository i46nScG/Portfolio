import type { Project } from "../../data/projects";
import { TiltCard } from "../ui/TiltCard";

export const repoSlug = (url: string) => url.replace(/^https?:\/\/github\.com\//i, "");

export const previewUrlOf = (p: Project) =>
    p.previewUrl || "https://" + p.name.toLowerCase().replace(/[^a-z0-9]/g, "") + ".local";

export function ProjectMetaGrid({ project }: { project: Project }) {
    return (
        <div className="grid min-w-0 grid-cols-2 gap-2.5 pt-1 sm:grid-cols-3">
            {project.meta.map((m) => (
                <div key={m.label} className="min-w-0 space-y-0.5">
                    <span className="block truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                        {m.label}
                    </span>
                    <span className="block truncate font-mono text-xs font-medium text-ink">
                        {m.value}
                    </span>
                </div>
            ))}
        </div>
    );
}

export function ProofBlock({ project }: { project: Project }) {
    const isBot = project.type === "bots";
    return (
        <div className="min-w-0 rounded-lg border border-line/60 bg-surface/90 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                <svg
                    className="h-3 w-3 shrink-0 text-ink"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    {isBot ? (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                    ) : (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                    )}
                </svg>
                <span className="truncate">
                    {isBot ? "Proof of Work & Architecture" : "Privacy & Offline Architecture"}
                </span>
            </div>
            <p className="mt-1 break-words font-sans text-xs leading-relaxed text-muted">
                {project.proof}
            </p>
        </div>
    );
}

export function ProjectHeader({ project }: { project: Project }) {
    return (
        <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-bg font-mono text-sm font-bold text-ink">
                    {project.name.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="truncate font-display text-lg font-bold tracking-tight text-ink">
                    {project.name}
                </h3>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line/80 bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-soft" />
                {project.lang}
            </span>
        </div>
    );
}

function GitHubIcon() {
    return (
        <svg
            className="h-4 w-4 shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
        </svg>
    );
}

interface ProjectCardProps {
    project: Project;
    onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
    return (
        <TiltCard
            className="card relative flex h-full w-full min-w-0 max-w-full cursor-pointer flex-col justify-between rounded-2xl border border-line bg-surface p-5 sm:p-6"
            onClick={(e) => {
                // Links and buttons inside the card keep their own behavior.
                if ((e.target as HTMLElement).closest("a, button")) return;
                onOpen(project);
            }}
        >
            <div className="min-w-0">
                <ProjectHeader project={project} />

                <p className="mt-4 break-words text-sm leading-relaxed text-muted">
                    {project.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-line/80 bg-bg/60 px-3 py-1 font-mono text-xs text-muted"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-5 flex min-w-0 items-center justify-between gap-2 border-t border-line/50 pt-4">
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener"
                    className="group/link inline-flex shrink-0 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                    <GitHubIcon />
                    <span>View Project</span>
                    <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover/link:translate-x-1"
                    >
                        →
                    </span>
                </a>
                <button
                    type="button"
                    onClick={() => onOpen(project)}
                    aria-label={`Open details for ${project.name}`}
                    className="shrink-0 font-mono text-xs text-muted/70 transition-colors hover:text-ink"
                >
                    Details
                </button>
            </div>
        </TiltCard>
    );
}
