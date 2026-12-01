import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "../../data/projects";
import { links } from "../../data/site";
import { Reveal } from "../ui/Motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectDialog } from "./ProjectDialog";

export function Projects() {
    const [selected, setSelected] = useState<Project | null>(null);

    return (
        <section id="projects" className="page-section px-5 py-20">
            <div className="mx-auto w-full min-w-0 max-w-6xl">
                <Reveal as="h2" className="font-display text-4xl font-bold tracking-tight">
                    Projects
                </Reveal>

                <div className="relative mt-10 grid w-full min-w-0 max-w-full grid-cols-1 gap-6 md:grid-cols-2">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.name}
                            className="min-w-0"
                            initial={{ opacity: 0, y: 14, scale: 0.97 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.45,
                                ease: "easeOut",
                                delay: i * 0.05,
                            }}
                        >
                            <ProjectCard project={project} onOpen={setSelected} />
                        </motion.div>
                    ))}
                </div>

                <a
                    href={links.githubRepos}
                    target="_blank"
                    rel="noopener"
                    className="mt-10 inline-block font-semibold text-accent underline-offset-4 hover:underline"
                >
                    All repositories on GitHub
                </a>
            </div>

            <ProjectDialog project={selected} onClose={() => setSelected(null)} />
        </section>
    );
}
