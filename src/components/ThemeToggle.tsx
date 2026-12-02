import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { motion } from "framer-motion";
import { themeList, useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
                <motion.button
                    type="button"
                    aria-label="Choose color theme"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-accent"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                    <svg
                        className="h-5 w-5 dark:hidden"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                    </svg>
                    <svg
                        className="hidden h-5 w-5 dark:block"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        viewBox="0 0 24 24"
                    >
                        <circle cx="12" cy="12" r="4" />
                        <path
                            strokeLinecap="round"
                            d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                        />
                    </svg>
                </motion.button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    align="end"
                    sideOffset={10}
                    collisionPadding={12}
                    className="z-[70] min-w-[10.5rem] rounded-2xl border border-line bg-bg/95 p-1.5 shadow-xl shadow-accent/10 backdrop-blur-md"
                >
                    {themeList.map((item) => {
                        const active = theme === item.id;
                        return (
                            <DropdownMenu.Item
                                key={item.id}
                                onSelect={() => setTheme(item.id)}
                                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm font-medium outline-none transition-colors data-[highlighted]:bg-surface"
                            >
                                <span className="flex items-center gap-2.5">
                                    <span
                                        className="h-3 w-3 rounded-full border border-line"
                                        style={{ backgroundColor: item.swatch }}
                                        aria-hidden="true"
                                    />
                                    <span className={active ? "text-ink" : "text-muted"}>
                                        {item.label}
                                    </span>
                                </span>
                                {active && (
                                    <span className="font-mono text-xs text-accent" aria-hidden="true">
                                        *
                                    </span>
                                )}
                            </DropdownMenu.Item>
                        );
                    })}
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    );
}
