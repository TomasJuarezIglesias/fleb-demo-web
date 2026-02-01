"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

interface logoProps {
  width  : number
  height : number
}

export function ThemeLogo({width, height} : logoProps) {
  const { theme, resolvedTheme } = useTheme();

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  const logoSrc =
    currentTheme === "dark"
      ? "/LogoDarkTheme.png"
      : "/LogoLightTheme.png";

  return (
    <Image
      src={logoSrc}
      alt="Logo"
      width={width}
      height={height}
      priority
    />
  );
}
