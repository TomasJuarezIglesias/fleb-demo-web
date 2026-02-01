"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LayoutDashboard, Users, ShoppingCart, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import { ThemeLogo } from "../ui/ThemeLogo";

// ─── tipos ───────────────────────────────────────────────────────────────────
interface NavItem {
    id: string;
    label: string;
    url : string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
}

// ─── items del menu ──────────────────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
    { id: "competidores", label: "Competidores", url:"Competidores" , icon: Users },
    { id: "pedidos", label: "Pedidos", url:"Pedidos" ,  icon: ShoppingCart },
    { id: "configuracion", label: "Configuración", url:"Configuracion" ,  icon: Settings },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────
export default function Sidebar() {
    const [expanded, setExpanded] = useState(false);
    const [activeItem, setActiveItem] = useState<string | null>(null);
    const leaveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
        if (leaveTimeout.current) {
            clearTimeout(leaveTimeout.current);
            leaveTimeout.current = null;
        }
        setExpanded(true);
    };

    const handleMouseLeave = () => {
        leaveTimeout.current = setTimeout(() => setExpanded(false), 150);
    };

    return (
        <TooltipProvider delayDuration={0}>
            <motion.aside
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                animate={{ width: expanded ? 220 : 72 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                className={cn(
                    "relative flex h-full flex-col",
                    "bg-sidebar text-sidebar-foreground",
                    "border-r border-border/50",
                    "rounded-r-2xl",
                    "shadow-lg shadow-black/10 dark:shadow-black/40"
                )}
            >
                <div className="mx-2 mt-2 rounded-xl bg-sidebar-accent/50 px-2">
                    <div
                        className={cn(
                            "flex flex-row items-center justify-center gap-2 py-4",
                            !expanded && "py-3"
                        )}
                    >
                        {!expanded &&
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
                            F
                        </div>}

                        <AnimatePresence>
                            {expanded && (
                                <motion.div
                                    className="justify-center"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ThemeLogo width={80} height={80} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* ── nav ── */}
                <div className="mx-2 mt-2 h-px bg-border/50">

                    <nav className="flex flex-1 flex-col gap-1 px-2 py-3">

                        {NAV_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeItem === item.id;

                            return (
                                <Tooltip key={item.id} open={expanded ? false : undefined}>
                                    <TooltipTrigger asChild>
                                        <Link
                                            onClick={() => setActiveItem(item.id)}
                                            className={cn(
                                                "group relative flex w-full items-center gap-3 rounded-lg py-2.5",
                                                expanded ? "px-3" : "px-5 justify-center",
                                                "text-sm text-muted-foreground transition-colors duration-200",
                                                "hover:bg-accent hover:text-foreground",
                                                isActive && "bg-accent text-foreground"
                                            )}
                                            href={item.url}
                                        >
                                            <Icon size={18} className="shrink-0" />

                                            <AnimatePresence>
                                                {expanded && (
                                                    <motion.span
                                                        initial={{ opacity: 0, x: -8 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        exit={{ opacity: 0, x: -8 }}
                                                        transition={{ duration: 0.2 }}
                                                        className="truncate text-left"
                                                    >
                                                        {item.label}
                                                    </motion.span>
                                                )}
                                            </AnimatePresence>
                                        </Link>
                                    </TooltipTrigger>

                                    <TooltipContent side="right">{item.label}</TooltipContent>
                                </Tooltip>
                            );
                        })}
                    </nav></div>
            </motion.aside>

        </TooltipProvider>
    );
}