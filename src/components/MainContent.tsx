import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { content, interests, projects, sections, type SectionId } from "../data/portfolio";

interface MainContentProps {
    active: SectionId;
    onNavigate: (id: SectionId) => void;
}

export function MainContent({ active, onNavigate }: MainContentProps) {
    const current = content[active];

    return (
        <section className="main-content">
            <div className="content-top">
                <span className="eyebrow">
                    <span className="eyebrow-line" />
                    {current.eyebrow}
                </span>
                <span className="coordinates">IND / 07°</span>
            </div>

            <div className="hero-content">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        className="hero-inner"
                        initial={{
                            opacity: 0,
                            y: 18,
                            filter: "blur(8px)",
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        exit={{
                            opacity: 0,
                            y: -12,
                            filter: "blur(6px)",
                        }}
                        transition={{
                            duration: 0.38,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <div className="hero-title">{current.title}</div>
                        <div className="hero-description">{current.description}</div>

                        {active === "interests" && (
                            <div className="interest-list">
                                {interests.map(([number, name, detail]) => (
                                    <div className="interest-item" key={number}>
                                        <span>{number}</span>
                                        <strong>{name}</strong>
                                        <small>{detail}</small>
                                    </div>
                                ))}
                            </div>
                        )}

                        {active === "projects" && (
                            <div className="project-list">
                                {projects.map((project, index) => (
                                    <div className="project-item" key={project.name}>
                                        <span className="project-index">0{index + 1}</span>
                                        <div className="project-info">
                                            <strong>{project.name}</strong>
                                            <small>{project.type}</small>
                                        </div>
                                        <span className="project-status">{project.status}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        {active === "about" && (
                            <div className="about-tags">
                                <span>JAVASCRIPT</span>
                                <span>WEB DEVELOPMENT</span>
                                <span>ANIME MANHWA</span>
                            </div>
                        )}

                        {active === "now" && (
                            <div className="now-indicator">
                                <span className="status-dot" />
                                CURRENTLY EXPLORING
                            </div>
                        )}

                        {active === "home" && (
                            <button className="discover-button" onClick={() => onNavigate("about")}>
                                <span>GET TO KNOW ME</span>
                                <ArrowUpRight size={16} />
                            </button>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="content-bottom">
                <span>{current.footer}</span>
                <div className="page-counter">
                    <span>
                        {sections
                            .findIndex((s) => s.id === active)
                            .toString()
                            .padStart(2, "0")}
                    </span>
                    <span className="counter-divider">/</span>
                    04
                </div>
            </div>
        </section>
    );
}
