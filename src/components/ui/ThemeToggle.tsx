"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeToggleSize = "sm" | "md" | "lg";

interface ThemeToggleProps {
  size?: ThemeToggleSize;
  showLabel?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: {
    container: "h-8 px-2 text-xs gap-2",
    switch: "h-5 w-9",
    thumb: "h-4 w-4",
    icon: 10,
  },
  md: {
    container: "h-9 px-3 text-sm gap-2.5",
    switch: "h-6 w-11",
    thumb: "h-5 w-5",
    icon: 12,
  },
  lg: {
    container: "h-10 px-4 text-base gap-3",
    switch: "h-7 w-14",
    thumb: "h-6 w-6",
    icon: 14,
  },
};

export function ThemeToggle({ 
  size = "sm", 
  showLabel = true,
  className 
}: ThemeToggleProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-between rounded-lg",
          sizeClasses[size].container,
          className
        )}
      >
        {showLabel && <span>Tema</span>}
        <div className={cn("rounded-full bg-muted", sizeClasses[size].switch)} />
      </div>
    );
  }

  const isDark = resolvedTheme === "dark";
  const sizes = sizeClasses[size];

  return (
    <div
      className={cn(
        "flex w-full cursor-pointer items-center justify-between rounded-lg",
        "text-foreground transition-colors",
        sizes.container,
        className
      )}
      role="button"
      tabIndex={0}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      onKeyDown={(e) => e.key === "Enter" && setTheme(isDark ? "light" : "dark")}
    >
      {showLabel && <span>Tema</span>}

      <div
        className={cn(
          "relative flex items-center rounded-full bg-muted transition-colors",
          sizes.switch
        )}
      >
        <motion.div
          initial={false}
          animate={{ 
            x: isDark ? "calc(100% + 2px)" : "2px"
          }}
          transition={{ 
            type: "spring",
            stiffness: 500,
            damping: 30
          }}
          className={cn(
            "absolute flex items-center justify-center rounded-full bg-background shadow-sm",
            sizes.thumb
          )}
        >
          {isDark ? (
            <Moon size={sizes.icon} className="text-foreground" />
          ) : (
            <Sun size={sizes.icon} className="text-foreground" />
          )}
        </motion.div>
      </div>
    </div>
  );
}