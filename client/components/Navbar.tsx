import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Sun, Moon, LogOut } from "lucide-react";
import { Button } from "./Button";

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains("dark"));

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      setIsDark(true);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 lg:left-64 h-16 bg-card border-b border-border flex items-center justify-between px-6 z-20">
      <div className="flex-1">
        <h2 className="text-lg font-semibold text-foreground">
          Welcome back, {user?.name}!
        </h2>
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          title="Toggle theme"
        >
          {isDark ? (
            <Sun size={20} className="text-muted-foreground" />
          ) : (
            <Moon size={20} className="text-muted-foreground" />
          )}
        </button>

        {/* User Menu */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
          title="Logout"
        >
          <LogOut size={18} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
};
