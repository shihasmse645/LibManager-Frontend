import React from "react";

interface StatusBadgeProps {
  status: "issued" | "returned" | "overdue" | "available" | "unavailable" | "pending";
  label?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label }) => {
  const statusConfig = {
    issued: {
      bg: "bg-blue-100 dark:bg-blue-900/30",
      text: "text-blue-700 dark:text-blue-300",
      dot: "bg-blue-500",
    },
    returned: {
      bg: "bg-success/10",
      text: "text-success dark:text-success/80",
      dot: "bg-success",
    },
    overdue: {
      bg: "bg-destructive/10",
      text: "text-destructive dark:text-destructive/80",
      dot: "bg-destructive",
    },
    available: {
      bg: "bg-success/10",
      text: "text-success dark:text-success/80",
      dot: "bg-success",
    },
    unavailable: {
      bg: "bg-destructive/10",
      text: "text-destructive dark:text-destructive/80",
      dot: "bg-destructive",
    },
    pending: {
      bg: "bg-warning/10",
      text: "text-warning dark:text-warning/80",
      dot: "bg-warning",
    },
  };

  const config = statusConfig[status];
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {displayLabel}
    </div>
  );
};
