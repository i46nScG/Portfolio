import { useEffect, useState } from "react";
import { CommandModal } from "./components/CommandModal";
import { Footer } from "./components/Footer";
import { MainContent } from "./components/MainContent";
import { RightPanel } from "./components/RightPanel";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { CONTACT_EMAIL, sections, type SectionId } from "./data/portfolio";
import "./index.css";

export default function App() {
    const [active, setActive] = useState<SectionId>("home");
    const [time, setTime] = useState<Date>(new Date());
    const [copied, setCopied] = useState(false);
    const [showCommand, setShowCommand] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setShowCommand(false);
                setActive("home");
            }

            if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                setShowCommand((v) => !v);
            }

            if (showCommand) {
                const index = Number(e.key);
                if (index >= 0 && index <= 4) {
                    setActive(sections[index].id);
                    setShowCommand(false);
                }
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [showCommand]);

    const navigate = (id: SectionId) => {
        setActive(id);
        setShowCommand(false);
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <main className="scene">
            <div className="grain" />

            <Topbar onNavigate={navigate} onOpenCommand={() => setShowCommand(true)} />

            <section className="workspace">
                <Sidebar active={active} onNavigate={navigate} />
                <MainContent active={active} onNavigate={navigate} />
                <RightPanel time={time} copied={copied} onCopyEmail={copyEmail} />
            </section>

            <Footer />

            <CommandModal
                open={showCommand}
                onClose={() => setShowCommand(false)}
                onNavigate={navigate}
            />
        </main>
    );
}
