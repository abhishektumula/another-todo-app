"use client";
import { IconMoon, IconSun } from "tabler-icons";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, [theme]);

  if (!mounted) return null;

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="w-full flex items-center justify-end px-2 py-2">
      <button onClick={handleThemeToggle}>
        {theme === "dark" ? (
          <IconSun className="p-2 border rounded-lg size-10" />
        ) : (
          <IconMoon className="p-2 border rounded-lg size-10" />
        )}
      </button>
    </div>
  );
};
