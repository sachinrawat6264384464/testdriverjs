/**
 * tourConfig.ts
 * Defines the Driver.js tour steps for HomeSync Dashboard onboarding.
 * Each step targets a specific UI element by its data-tour or id attribute.
 */

import type { DriveStep, Config } from "driver.js";

/** All 9 tour steps + completion step */
export const tourSteps: DriveStep[] = [
  // Step 1 — Welcome
  {
    element: "#tour-welcome",
    popover: {
      title: "👋 Welcome to HomeSync Dashboard",
      description:
        "We'll give you a quick tour of the application to help you get started. Follow along to discover all the powerful features.",
      side: "bottom",
      align: "center",
    },
  },
  // Step 2 — Sidebar
  {
    element: "#tour-sidebar",
    popover: {
      title: "🧭 Navigation Menu",
      description:
        "Use the sidebar to access Dashboard, Organizations, Users, Billing, Reports, and Settings — all your key areas in one place.",
      side: "right",
      align: "start",
    },
  },
  // Step 3 — Search
  {
    element: "#tour-search",
    popover: {
      title: "🔍 Global Search",
      description:
        "Search organizations, users, invoices, and reports instantly across your entire workspace.",
      side: "bottom",
      align: "start",
    },
  },
  // Step 4 — Analytics Cards
  {
    element: "#tour-analytics",
    popover: {
      title: "📊 Dashboard Analytics",
      description:
        "Monitor total users, revenue, active organizations, and system statistics at a glance with real-time metrics.",
      side: "bottom",
      align: "center",
    },
  },
  // Step 5 — Create Organization
  {
    element: "#tour-create-org",
    popover: {
      title: "🏢 Create Organization",
      description:
        "Click here to create your first organization and start managing your team, projects, and billing.",
      side: "left",
      align: "start",
    },
  },
  // Step 6 — Recent Activity
  {
    element: "#tour-activity",
    popover: {
      title: "📋 Recent Activities",
      description:
        "Track all recent user and organization activities including logins, updates, and system events.",
      side: "top",
      align: "center",
    },
  },
  // Step 7 — Notifications
  {
    element: "#tour-notifications",
    popover: {
      title: "🔔 Notifications",
      description:
        "Receive important alerts, system updates, and team notifications. The badge shows unread count.",
      side: "bottom",
      align: "end",
    },
  },
  // Step 8 — User Profile
  {
    element: "#tour-profile",
    popover: {
      title: "👤 Profile Settings",
      description:
        "Manage your account details, preferences, and security settings, or log out from here.",
      side: "bottom",
      align: "end",
    },
  },
  // Step 9 — Settings
  {
    element: "#tour-settings",
    popover: {
      title: "⚙️ Application Settings",
      description:
        "Configure system settings, integrations, API keys, team permissions, and workspace preferences.",
      side: "right",
      align: "end",
    },
  },
  // Step 10 — Completion
  {
    element: "#tour-welcome",
    popover: {
      title: "🎉 You're Ready!",
      description:
        "Your HomeSync dashboard tour is complete. You're all set to manage your organizations and teams. Enjoy using HomeSync!",
      side: "bottom",
      align: "center",
    },
  },
];

/** Driver.js global configuration */
export const driverConfig: Omit<Config, "steps"> = {
  animate: true,
  allowClose: true,
  overlayOpacity: 0.45,
  stagePadding: 8,
  stageRadius: 10,
  smoothScroll: true,
  showProgress: true,
  progressText: "{{current}} of {{total}}",
  nextBtnText: "Next →",
  prevBtnText: "← Previous",
  doneBtnText: "Finish 🎉",
  showButtons: ["next", "previous", "close"],
  popoverClass: "homesync-popover",
};
