/**
 * Sidebar.tsx
 * Left navigation sidebar for HomeSync Dashboard.
 * Includes logo, primary nav links, and settings link with tour IDs.
 */

"use client";

import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  ChevronRight,
  Zap,
} from "lucide-react";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  badge?: string;
  id?: string;
  active?: boolean;
}

const primaryNavItems: NavItem[] = [
  {
    icon: <LayoutDashboard size={18} />,
    label: "Dashboard",
    active: true,
  },
  {
    icon: <Building2 size={18} />,
    label: "Organizations",
    badge: "12",
  },
  {
    icon: <Users size={18} />,
    label: "Users",
    badge: "248",
  },
  {
    icon: <CreditCard size={18} />,
    label: "Billing",
  },
  {
    icon: <BarChart3 size={18} />,
    label: "Reports",
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar" id="tour-sidebar" aria-label="Navigation Sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">🏠</div>
        <div>
          <div className="logo-text">HomeSync</div>
        </div>
        <span className="logo-badge">Pro</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main Menu</div>

        {primaryNavItems.map((item) => (
          <div
            key={item.label}
            className={`nav-item ${item.active ? "active" : ""}`}
            role="menuitem"
            tabIndex={0}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && (
              <span className="nav-badge">{item.badge}</span>
            )}
            {item.active && (
              <ChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.5 }} />
            )}
          </div>
        ))}

        <div className="nav-section-label" style={{ marginTop: "16px" }}>
          System
        </div>

        {/* Settings — tour target */}
        <div
          className="nav-item"
          id="tour-settings"
          role="menuitem"
          tabIndex={0}
          aria-label="Application Settings"
        >
          <span className="nav-icon">
            <Settings size={18} />
          </span>
          <span>Settings</span>
        </div>
      </nav>

      {/* Sidebar footer — upgrade prompt */}
      <div className="sidebar-footer">
        <div
          style={{
            background: "rgba(99,102,241,0.08)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: "12px",
            padding: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "8px",
            }}
          >
            <Zap size={16} color="#f59e0b" />
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              Upgrade to Enterprise
            </span>
          </div>
          <p
            style={{
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              lineHeight: 1.5,
            }}
          >
            Unlock advanced analytics, SSO, and unlimited organizations.
          </p>
          <button
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "7px",
              borderRadius: "8px",
              background: "var(--gradient-primary)",
              border: "none",
              color: "white",
              fontSize: "0.75rem",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}
