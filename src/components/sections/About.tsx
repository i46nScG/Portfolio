import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { links } from "../../data/site";
import { Reveal } from "../ui/Motion";
import { Tip } from "../ui/Tip";

interface AniListActivity {
    title: string;
    type: "ANIME" | "MANGA";
    progress: number | null;
    url: string;
}

const ANILIST_QUERY = `
query ($name: String) {
  anime: MediaListCollection(userName: $name, type: ANIME, sort: UPDATED_TIME_DESC, chunk: 1, perChunk: 1) {
    lists {
      entries {
        updatedAt
        progress
        media {
          type
          title {
            romaji
            english
            native
          }
          siteUrl
        }
      }
    }
  }
  manga: MediaListCollection(userName: $name, type: MANGA, sort: UPDATED_TIME_DESC, chunk: 1, perChunk: 1) {
    lists {
      entries {
        updatedAt
        progress
        media {
          type
          title {
            romaji
            english
            native
          }
          siteUrl
        }
      }
    }
  }
}
`;

function useBandungTime() {
    const format = () =>
        new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Jakarta",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        }).format(new Date());

    const [time, setTime] = useState(format);

    useEffect(() => {
        const id = window.setInterval(() => setTime(format()), 1000);
        return () => window.clearInterval(id);
    }, []);

    return time;
}

function useLatestAniList() {
    const [activity, setActivity] = useState<AniListActivity | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        fetch("https://graphql.anilist.co", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query: ANILIST_QUERY, variables: { name: "Tokioshy" } }),
            signal: controller.signal,
        })
            .then((res) => (res.ok ? res.json() : null))
            .then((json) => {
                const animeEntries =
                    json?.data?.anime?.lists?.flatMap(
                        (l: { entries?: unknown[] }) => l.entries ?? [],
                    ) ?? [];
                const mangaEntries =
                    json?.data?.manga?.lists?.flatMap(
                        (l: { entries?: unknown[] }) => l.entries ?? [],
                    ) ?? [];

                const getPreferredTitle = (title?: {
                    english?: string | null;
                    native?: string | null;
                    romaji?: string | null;
                }) => title?.english || title?.native || title?.romaji || "";

                const latest = [...animeEntries, ...mangaEntries]
                    .filter((entry) => Boolean(getPreferredTitle(entry?.media?.title)))
                    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0))[0];

                if (!latest) return;
                setActivity({
                    title: getPreferredTitle(latest.media.title),
                    type: latest.media.type === "MANGA" ? "MANGA" : "ANIME",
                    progress: latest.progress ?? null,
                    url: latest.media.siteUrl ?? links.anilist,
                });
            })
            .catch(() => {});

        return () => controller.abort();
    }, []);

    return activity;
}

const currentlyInto = [
    {
        label: "Reading & Watching",
        value: "Manhwa & seasonal anime",
        note: "Weekly chapters > waiting a month",
        href: links.anilist,
    },
    {
        label: "Writing",
        value: "Stories on Wattpad",
        note: "When I feel like writing instead of coding",
        href: links.wattpad,
    },
    {
        label: "Music & Brainrot",
        value: "21 Savage · Instagram",
        note: "Mostly whatever Spotify plays next",
    },
    {
        label: "Daily Setup",
        value: "Linux Mint · VS Code",
        note: "Bash, Helium browser, kitty terminal",
    },
];

export function About() {
    const time = useBandungTime();
    const aniActivity = useLatestAniList();

    return (
        <section id="about" className="page-section px-5 py-20">
            <div className="mx-auto w-full max-w-6xl">
                <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                            // who &amp; what
                        </p>
                        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight">
                            About &amp; Now
                        </h2>
                    </div>
                    <p className="font-mono text-xs text-muted">
                        Bandung, ID · <span className="text-ink">{time} WIB</span>
                    </p>
                </Reveal>

                <div className="grid gap-4 md:grid-cols-12">
                    <Reveal
                        variant="left"
                        className="flex flex-col justify-center gap-7 rounded-3xl border border-line bg-surface p-6 sm:p-7 md:col-span-5"
                    >
                        <Tip content="github.com/i46nScG" side="bottom">
                            <motion.a
                                className="profile-card !mx-auto !mt-0"
                                href={links.github}
                                target="_blank"
                                rel="noopener"
                                aria-label="View Tokioshy's GitHub profile"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                            >
                                <span className="profile-avatar-wrap">
                                    <img
                                        className="profile-avatar"
                                        src={links.githubAvatar}
                                        alt="Tokioshy's GitHub profile picture"
                                        width={96}
                                        height={96}
                                        loading="eager"
                                    />
                                </span>
                                <span className="profile-caption">
                                    <strong>Tokioshy</strong>
                                    <span>Bandung · Indonesia</span>
                                </span>
                                <span className="profile-arrow" aria-hidden="true">
                                    ↗
                                </span>
                            </motion.a>
                        </Tip>

                        <div className="space-y-3 text-base leading-relaxed text-muted">
                            <p>
                                Hey, I&apos;m Tokioshy (pronounced{" "}
                                <span className="text-ink">Tō-ki-ō-shi</span>). I started coding in
                                middle school with JavaScript—mostly because I wanted to make a
                                Discord bot, and it looks cool. I want to be looking cool.
                            </p>
                            <p>
                                These days I run{" "}
                                <span className="font-semibold text-ink">Harmony Hub</span> and
                                spend my time building Discord bots, small web tools, and random
                                side projects just for fun.
                            </p>
                        </div>
                    </Reveal>

                    <div className="grid gap-4 sm:grid-cols-2 md:col-span-7">
                        <Reveal className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:col-span-2">
                            <div className="flex items-center justify-between gap-3">
                                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                                    <span className="status-dot" />
                                    Now
                                </span>
                                <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                                    live status
                                </span>
                            </div>
                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs font-medium text-muted">Current focus</p>
                                    <p className="mt-1 font-display text-lg font-semibold text-ink">
                                        Discord bots, anime &amp; learning Rust
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-muted">
                                        Latest on AniList
                                    </p>
                                    {aniActivity ? (
                                        <a
                                            href={aniActivity.url}
                                            target="_blank"
                                            rel="noopener"
                                            className="mt-1 inline-block font-display text-lg font-semibold text-accent underline-offset-4 hover:underline"
                                        >
                                            {aniActivity.title}
                                            {aniActivity.progress
                                                ? ` (${aniActivity.type === "MANGA" ? "ch" : "ep"} ${aniActivity.progress})`
                                                : ""}
                                        </a>
                                    ) : (
                                        <a
                                            href={links.anilist}
                                            target="_blank"
                                            rel="noopener"
                                            className="mt-1 inline-block font-display text-lg font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
                                        >
                                            Check my AniList ↗
                                        </a>
                                    )}
                                </div>
                            </div>
                        </Reveal>

                        {currentlyInto.map((item, i) => (
                            <Reveal
                                key={item.label}
                                delay={0.05 * (i + 1)}
                                className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-5"
                            >
                                <div>
                                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                                        {item.label}
                                    </p>
                                    {item.href ? (
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener"
                                            className="mt-2 inline-flex items-center gap-1 font-display text-lg font-semibold text-ink transition hover:text-accent"
                                        >
                                            <span>{item.value}</span>
                                            <span aria-hidden="true">↗</span>
                                        </a>
                                    ) : (
                                        <p className="mt-2 font-display text-lg font-semibold text-ink">
                                            {item.value}
                                        </p>
                                    )}
                                </div>
                                <p className="mt-3 text-sm text-muted">{item.note}</p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
