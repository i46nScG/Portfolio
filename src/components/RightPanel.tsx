import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

interface RightPanelProps {
    time: Date;
    copied: boolean;
    onCopyEmail: () => void;
}

export function RightPanel({ time, copied, onCopyEmail }: RightPanelProps) {
    return (
        <aside className="right-panel">
            <div className="panel-top">
                <span className="sidebar-label">A LITTLE SOMETHING</span>
                <span className="panel-mark">✳</span>
            </div>

            <div className="visual-object">
                <motion.div
                    className="orbit orbit-one"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 28,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <motion.div
                    className="orbit orbit-two"
                    animate={{ rotate: -360 }}
                    transition={{
                        duration: 38,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <motion.div
                    className="orbit orbit-three"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 50,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
                <motion.div
                    className="core"
                    animate={{ scale: [1, 1.035, 1] }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <span>T</span>
                </motion.div>
                <span className="orbit-point point-one" />
                <span className="orbit-point point-two" />
                <span className="orbit-point point-three" />
            </div>

            <div className="panel-caption">
                <span className="caption-index">FIG. 001</span>
                <span>AN ONGOING EXPERIMENT</span>
            </div>

            <div className="panel-bottom">
                <div className="clock-block">
                    <span className="sidebar-label">LOCAL TIME</span>
                    <span className="clock">
                        {time.toLocaleTimeString("en-GB", {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                        })}
                    </span>
                </div>
                <div className="contact-block">
                    <span className="sidebar-label">SAY HELLO</span>
                    <button className="email-button" onClick={onCopyEmail}>
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        {copied ? "COPIED" : "COPY EMAIL"}
                    </button>
                </div>
            </div>
        </aside>
    );
}
