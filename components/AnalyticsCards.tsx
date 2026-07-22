/**
 * AnalyticsCards.tsx
 * Grid of metric cards displaying Users, Revenue, Active Organizations, and System Uptime stats.
 */

"use client";

import { Users, DollarSign, Building, Activity, TrendingUp, TrendingDown } from "lucide-react";

interface MetricItem {
  id: string;
  label: string;
  value: string;
  change: string;
  isUp: boolean;
  icon: React.ReactNode;
  colorClass: "blue" | "green" | "orange" | "cyan";
}

const metrics: MetricItem[] = [
  {
    id: "total-users",
    label: "Total Active Users",
    value: "14,892",
    change: "+12.4%",
    isUp: true,
    icon: <Users size={20} />,
    colorClass: "blue",
  },
  {
    id: "monthly-revenue",
    label: "Monthly Revenue",
    value: "$48,250",
    change: "+8.1%",
    isUp: true,
    icon: <DollarSign size={20} />,
    colorClass: "green",
  },
  {
    id: "active-orgs",
    label: "Active Organizations",
    value: "128",
    change: "+5 new",
    isUp: true,
    icon: <Building size={20} />,
    colorClass: "orange",
  },
  {
    id: "system-uptime",
    label: "System Health & Uptime",
    value: "99.98%",
    change: "0.01%",
    isUp: true,
    icon: <Activity size={20} />,
    colorClass: "cyan",
  },
];

export function AnalyticsCards() {
  return (
    <div className="analytics-grid" id="tour-analytics">
      {metrics.map((metric) => (
        <div key={metric.id} className={`metric-card ${metric.colorClass}`}>
          <div className="metric-header">
            <div className={`metric-icon ${metric.colorClass}`}>
              {metric.icon}
            </div>
            <div className={`metric-trend ${metric.isUp ? "up" : "down"}`}>
              {metric.isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>{metric.change}</span>
            </div>
          </div>
          <div className="metric-value">{metric.value}</div>
          <div className="metric-label">{metric.label}</div>
        </div>
      ))}
    </div>
  );
}
