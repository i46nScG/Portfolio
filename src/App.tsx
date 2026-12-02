import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { ReadyContext, useSiteReady, useSiteReadyState } from "./hooks/useSiteReady";
import { ThemeProvider } from "./hooks/useTheme";
import { useSectionNavigation } from "./hooks/useSectionNavigation";
import { Header } from "./components/Header";
import { Loader } from "./components/Loader";
import { ScrollProgress } from "./components/ScrollProgress";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { Showcase } from "./components/sections/Showcase";
import { Stack } from "./components/sections/Stack";
import { TooltipProvider } from "./components/ui/Tip";

function Site() {
    const reduced = !!useReducedMotion();
    const ready = useSiteReady();
    const lenis = useLenis();
    const activeIndex = useSectionNavigation(reduced, lenis);

    return (
        <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.65, ease: "easeOut" }}
        >
            <ScrollProgress />
            <Header activeIndex={activeIndex} />
            <main id="top" className="relative z-10 w-full max-w-full overflow-x-hidden">
                <Hero />
                <About />
                <Projects />
                <Stack />
                <Showcase />
                <Contact />
            </main>
        </motion.div>
    );
}

export default function App() {
    const ready = useSiteReadyState();

    return (
        <ThemeProvider>
            <ReadyContext.Provider value={ready}>
                <TooltipProvider>
                    <Loader />
                    <Site />
                </TooltipProvider>
            </ReadyContext.Provider>
        </ThemeProvider>
    );
}
