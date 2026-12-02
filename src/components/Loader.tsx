import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useSiteReady } from "../hooks/useSiteReady";

export function Loader() {
    const ready = useSiteReady();
    const reduced = useReducedMotion();

    return (
        <AnimatePresence>
            {!ready && (
                <motion.div
                    id="loader"
                    className="site-loader"
                    role="status"
                    aria-live="polite"
                    exit={{ opacity: 0, pointerEvents: "none" }}
                    transition={reduced ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
                >
                    <div className="loader-content">
                        <span className="loader-indicator" aria-hidden="true" />
                        <span>Waking up the workers..</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
