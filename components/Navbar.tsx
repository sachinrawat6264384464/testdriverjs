/**
 * Navbar.tsx
 * Top Navigation Bar containing Search box, Notifications, Theme toggle, and User Profile badge.
 */

"use client";

import { useState, useEffect } from "react";
import { Search, Bell, Sun, Moon, Sparkles, ChevronDown } from "lucide-react";

interface NavbarProps {
  onRestartTour: () => void;
}

export function Navbar({ onRestartTour }: NavbarProps) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
    }
  }, [isDark]);

  return (
    <header className="navbar">
      {/* Global Search Box - tour target */}
      <div className="search-container" id="tour-search">
        <Search className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search organizations, users, invoices (Cmd + K)..."
          aria-label="Global Search"
        />
      </div>

      {/* Navbar Right Actions */}
      <div className="navbar-actions">
        {/* Restart Tour button header trigger */}
        <button
          onClick={onRestartTour}
          className="icon-btn"
          title="Restart Onboarding Tour"
          aria-label="Restart Tour"
          style={{ width: "auto", padding: "0 12px", gap: "6px" }}
        >
          <Sparkles size={16} color="#6366f1" />
          <span style={{ fontSize: "0.78rem", fontWeight: 600 }}>Tour</span>
        </button>

        {/* Theme Switcher */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="icon-btn"
          title="Toggle Light/Dark Theme"
          aria-label="Toggle Theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications Icon - tour target */}
        <button
          className="icon-btn"
          id="tour-notifications"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="notification-badge">3</span>
        </button>

        {/* User Profile - tour target */}
        <div
          className="user-profile-btn"
          id="tour-profile"
          role="button"
          tabIndex={0}
          aria-label="User Profile Settings"
        >
          <div className="user-avatar">HS</div>
          <span className="user-name">Alex Morgan</span>
          <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
        </div>
      </div>
    </header>
  );
}
