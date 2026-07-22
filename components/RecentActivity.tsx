/**
 * RecentActivity.tsx
 * Recent Activity Table component showing user actions, organization updates, and timestamps.
 */

"use client";

import { ArrowUpRight } from "lucide-react";

interface ActivityRow {
  id: string;
  user: string;
  avatarBg: string;
  action: string;
  organization: string;
  status: "active" | "pending" | "inactive";
  time: string;
}

const activities: ActivityRow[] = [
  {
    id: "act-1",
    user: "Sarah Chen",
    avatarBg: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    action: "Created new workspace project",
    organization: "Acme Corp",
    status: "active",
    time: "2 mins ago",
  },
  {
    id: "act-2",
    user: "David Miller",
    avatarBg: "linear-gradient(135deg, #10b981, #059669)",
    action: "Updated enterprise billing plan",
    organization: "Linear Labs",
    status: "active",
    time: "14 mins ago",
  },
  {
    id: "act-3",
    user: "Elena Rostova",
    avatarBg: "linear-gradient(135deg, #f59e0b, #d97706)",
    action: "Invited 5 team members",
    organization: "Notion Systems",
    status: "pending",
    time: "1 hour ago",
  },
  {
    id: "act-4",
    user: "Marcus Vance",
    avatarBg: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    action: "Configured SAML Single Sign-On",
    organization: "Atlassian Hub",
    status: "active",
    time: "3 hours ago",
  },
  {
    id: "act-5",
    user: "Jessica Alba",
    avatarBg: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    action: "Exported Q3 revenue reports",
    organization: "HubSpot Global",
    status: "inactive",
    time: "5 hours ago",
  },
];

export function RecentActivity() {
  return (
    <div className="card" id="tour-activity">
      <div className="card-header">
        <h2 className="card-title">Recent Activities</h2>
        <button
          style={{
            background: "none",
            border: "none",
            color: "var(--brand-primary)",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          View All <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="card-body" style={{ overflowX: "auto" }}>
        <table className="activity-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Organization</th>
              <th>Status</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((act) => (
              <tr key={act.id}>
                <td>
                  <div className="activity-user">
                    <div
                      className="activity-avatar"
                      style={{ background: act.avatarBg }}
                    >
                      {act.user
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <span style={{ fontWeight: 600 }}>{act.user}</span>
                  </div>
                </td>
                <td>{act.action}</td>
                <td style={{ fontWeight: 500, color: "var(--text-primary)" }}>
                  {act.organization}
                </td>
                <td>
                  <span className={`status-badge ${act.status}`}>
                    <span className="status-dot"></span>
                    {act.status}
                  </span>
                </td>
                <td style={{ color: "var(--text-muted)", fontSize: "0.78rem" }}>
                  {act.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
