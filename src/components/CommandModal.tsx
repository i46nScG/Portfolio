import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { sections, type SectionId } from "../data/portfolio";

interface CommandModalProps {
    open: boolean;
    onClose: () => void;
    onNavigate: (id: SectionId) => void;
}

export function CommandModal({ open, onClose, onNavigate }: CommandModalProps) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="command-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="command-modal"
                        initial={{ opacity: 0, y: 15, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="modal-heading">
                            <div>
                                <span className="sidebar-label">QUICK NAVIGATION</span>
                                <h3>Where to?</h3>
                            </div>
                            <button className="close-modal" onClick={onClose}>
                                <X size={18} />
                            </button>
                        </div>
                        {sections.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    className="command-option"
                                    key={item.id}
                                    onClick={() => onNavigate(item.id)}
                                >
                                    <Icon size={16} />
                                    <span>{item.label}</span>
                                    <kbd>{item.number}</kbd>
                                </button>
                            );
                        })}
                        <div className="modal-footer">ESC TO CLOSE · SELECT TO EXPLORE</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
