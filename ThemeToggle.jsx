import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="fixed right-4 top-4 z-50 rounded-full border px-3 py-2 text-sm backdrop-blur
                 bg-white/70 dark:bg-black/50 hover:opacity-90"
      aria-label="Toggle theme"
      title="Toggle light/dark"
    >
      {theme === "dark" ? "🌕 Light" : "🌑 Dark"}
    </button>
  );
}
