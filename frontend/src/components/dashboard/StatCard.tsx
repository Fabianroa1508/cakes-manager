import "./StatCard.css";

const VARIANT_ICONS: Record<string, string> = {
  success: "ti-trending-up",
  warning: "ti-alert-triangle",
  danger:  "ti-trending-down",
  accent:  "ti-wallet",
  purple:  "ti-star",
  info:    "ti-info-circle",
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: string;
  variant?: "success" | "warning" | "danger" | "accent" | "purple" | "info";
  sub?: string;
}

export default function StatCard({
  title,
  value,
  variant = "accent",
  sub,
}: StatCardProps) {
  const iconClass = VARIANT_ICONS[variant] ?? "ti-chart-bar";

  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-label">
        <i className={`ti ${iconClass}`} aria-hidden="true" style={{ marginRight: 6, fontSize: 12 }} />
        {title}
      </div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

export function BalanceCard({ value }: { value: string | number }) {
  return (
    <div className="balance-card">
      <div className="stat-label">
        <i className="ti ti-wallet" aria-hidden="true" style={{ marginRight: 6, fontSize: 12 }} />
        Balance actual
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
}