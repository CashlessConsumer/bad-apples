import { Link } from "react-router-dom";
import { Moon, Sun, GitBranch } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="text-destructive">●</span>
          <span>Bad Apples</span>
        </Link>

        <nav className="flex items-center gap-3">
          <a
            href="https://github.com/srikanthlogic"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            title="Source on GitHub"
          >
            <GitBranch className="size-4" />
          </a>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-muted-foreground hover:text-foreground transition-colors"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
