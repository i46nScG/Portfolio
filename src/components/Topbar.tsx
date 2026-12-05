import { Command } from "lucide-react";
import type { SectionId } from "../data/portfolio";

interface TopbarProps {
    onNavigate: (id: SectionId) => void;
    onOpenCommand: () => void;
}

export function Topbar({ onNavigate, onOpenCommand }: TopbarProps) {
    return (
        <header className="topbar">
            <button className="brand" onClick={() => onNavigate("home")}>
                <span className="brand-symbol">T.</span>
                <span className="brand-name">TOKIOSHY</span>
            </button>

            <div className="top-status">
                <span className="status-dot" />
                PERSONAL SPACE — ONLINE
            </div>

            <button className="command-trigger" onClick={onOpenCommand}>
                <Command size={13} />
                <span>COMMAND</span>
                <kbd>⌘ K</kbd>
            </button>
        </header>
    );
}
