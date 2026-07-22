/**
 * QuickActions.tsx
 * Quick Actions side panel containing Primary CTA buttons, Settings trigger, and Restart Tour button.
 */

"use client";

import { Plus, UserPlus, Settings, Sparkles, FileText } from "lucide-react";

interface QuickActionsProps {
  onRestartTour: () => void;
}

export function QuickActions({ onRestartTour }: QuickActionsProps) {
  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Quick Actions</h2>
      </div>

      <div className="card-body">
        <div className="quick-actions">
          {/* Create Organization Button - tour target */}
          <button
            className="action-btn primary"
            id="tour-create-org"
            aria-label="Create Organization"
          >
            <div className="action-icon-wrap">
              <Plus size={18} />
            </div>
            <span>Create Organization</span>
          </button>

          {/* Invite Member */}
          <button className="action-btn" aria-label="Invite Team Members">
            <div
              className="action-icon-wrap"
              style={{ background: "rgba(16, 185, 129, 0.12)", color: "#10b981" }}
            >
              <UserPlus size={18} />
            </div>
            <span>Invite Team Member</span>
          </button>

          {/* Generate Report */}
          <button className="action-btn" aria-label="Generate Report">
            <div
              className="action-icon-wrap"
              style={{ background: "rgba(245, 158, 11, 0.12)", color: "#f59e0b" }}
            >
              <FileText size={18} />
            </div>
            <span>Generate Report</span>
          </button>

          {/* Restart Tour Button */}
          <button
            className="action-btn restart"
            onClick={onRestartTour}
            aria-label="Restart Onboarding Tour"
          >
            <div
              className="action-icon-wrap"
              style={{ background: "rgba(6, 182, 212, 0.2)", color: "#06b6d4" }}
            >
              <Sparkles size={18} />
            </div>
            <span>Restart Tour</span>
          </button>
        </div>
      </div>
    </div>
  );
}
