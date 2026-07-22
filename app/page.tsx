/**
 * HomeSync SaaS Dashboard - Main Page
 * Enterprise-level interactive onboarding experience using Driver.js.
 */

"use client";

import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { AnalyticsCards } from "@/components/AnalyticsCards";
import { RecentActivity } from "@/components/RecentActivity";
import { QuickActions } from "@/components/QuickActions";
import { useOnboarding } from "@/hooks/useOnboarding";
import { Sparkles, Play, Layers, ArrowRight } from "lucide-react";

export default function HomeSyncDashboard() {
  const { startTour, restartTour } = useOnboarding();

  return (
    <div className="dashboard-layout">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="main-content">
        {/* Top Navbar */}
        <Navbar onRestartTour={restartTour} />

        {/* Dashboard Scrollable Body */}
        <main className="dashboard-body">
          {/* Welcome Anchor element for Tour Step 1 & Step 10 */}
          <div
            id="tour-welcome"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.12) 100%)",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: "16px",
              padding: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "var(--brand-primary)",
                  background: "rgba(99,102,241,0.15)",
                  padding: "4px 10px",
                  borderRadius: "20px",
                  marginBottom: "8px",
                }}
              >
                <Sparkles size={14} /> Interactive Onboarding Active
              </div>
              <h1 className="page-title">
                Welcome to HomeSync Dashboard 👋
              </h1>
              <p className="page-subtitle">
                Manage your enterprise organizations, track metrics, and scale your workflows effortlessly.
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button
                onClick={restartTour}
                className="action-btn primary"
                style={{ width: "auto", padding: "10px 18px" }}
              >
                <Play size={16} />
                <span>Start Product Tour</span>
              </button>
            </div>
          </div>

          {/* Section 1: Dashboard Analytics Grid */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <Layers size={18} color="var(--brand-primary)" />
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                }}
              >
                Overview Analytics
              </h2>
            </div>
            <AnalyticsCards />
          </div>

          {/* Section 2: Recent Activity & Quick Actions */}
          <div className="content-row">
            <RecentActivity />
            <QuickActions onRestartTour={restartTour} />
          </div>
        </main>
      </div>
    </div>
  );
}
