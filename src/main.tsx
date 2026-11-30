import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import App from "./App";
import "lenis/dist/lenis.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <MotionConfig reducedMotion="user">
            <ReactLenis
                root
                options={{ autoRaf: true, lerp: 0.1, respectReducedMotion: true }}
            >
                <App />
            </ReactLenis>
        </MotionConfig>
    </StrictMode>,
);
