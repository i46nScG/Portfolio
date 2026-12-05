import { motion } from "framer-motion";
import { sections, type SectionId } from "../data/portfolio";

interface SidebarProps {
    active: SectionId;
    onNavigate: (id: SectionId) => void;
}

export function Sidebar({ active, onNavigate }: SidebarProps) {
    return (
        <aside className="sidebar">
            <div className="sidebar-label">EXPLORATION</div>

            <nav className="navigation">
                {sections.map((item) => {
                    const Icon = item.icon;
                    const selected = active === item.id;

                    return (
                        <button
                            key={item.id}
                            className={`nav-item ${selected ? "selected" : ""}`}
                            onClick={() => onNavigate(item.id)}
                        >
                            <span className="nav-number">{item.number}</span>
                            <Icon size={15} strokeWidth={1.6} />
                            <span className="nav-label">{item.label}</span>
                            {selected && (
                                <motion.span layoutId="nav-indicator" className="nav-indicator" />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-label">ELSEWHERE</div>
                <div className="social-links">
                    <a
                        href="https://github.com/i46nScG"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.91.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                        </svg>
                    </a>

                    <a
                        href="https://instagram.com/Tokioshy"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="17"
                            height="17"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        >
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="18" cy="6" r=".8" fill="currentColor" />
                        </svg>
                    </a>
                </div>
            </div>
        </aside>
    );
}
