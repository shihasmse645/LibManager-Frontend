import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/Button";
import { dashboardAPI } from "@/services/api";
import { BookOpen, FolderOpen, Plus, ArrowRight, BookMarked, RotateCcw } from "lucide-react";
import { DashboardStats, dashboardFromJson } from "@/models/dashboard";

// interface DashboardStats {
//   total_books: number;
//   total_categories: number;
//   issued_books: number;
//   returned_books: number;
// }

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await dashboardAPI.getDashboard();
      // setStats(response.data);
      setStats(dashboardFromJson(response.data));
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch dashboard data");
    } finally {
      setIsLoading(false);
    }
  };

  const StatCard: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: number;
    color: "blue" | "purple" | "green" | "orange";
  }> = ({ icon, label, value, color }) => {
    const colorClasses = {
      blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300",
      purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300",
      green: "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300",
      orange: "bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300",
    };

    const iconColorClasses = {
      blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-600",
      purple: "bg-purple-100 dark:bg-purple-900/40 text-purple-600",
      green: "bg-green-100 dark:bg-green-900/40 text-green-600",
      orange: "bg-orange-100 dark:bg-orange-900/40 text-orange-600",
    };

    return (
      <div className={`card-base ${colorClasses[color]}`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium opacity-75">{label}</p>
            <p className="text-4xl font-bold mt-2">{value}</p>
          </div>
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconColorClasses[color]}`}>
            {icon}
          </div>
        </div>
      </div>
    );
  };

  const QuickActionButton: React.FC<{
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
  }> = ({ icon, label, onClick }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 group"
    >
      <div className="w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
        {icon}
      </div>
      <span className="font-medium text-foreground group-hover:text-primary transition-colors">
        {label}
      </span>
    </button>
  );

  return (
    <DashboardLayout title="Dashboard" description="Welcome to your Library Management System">
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card-base h-32 animate-pulse bg-muted/50" />
          ))}
        </div>
      ) : stats ? (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<BookOpen size={28} />}
              label="Total Books"
              value={stats.total_books}
              color="blue"
            />
            <StatCard
              icon={<FolderOpen size={28} />}
              label="Total Categories"
              value={stats.total_categories}
              color="purple"
            />
            <StatCard
              icon={<BookMarked size={28} />}
              label="Issued Books"
              value={stats.issued_books}
              color="orange"
            />
            <StatCard
              icon={<RotateCcw size={28} />}
              label="Returned Books"
              value={stats.returned_books}
              color="green"
            />
          </div>

          {/* Quick Actions */}
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <QuickActionButton
                icon={<BookOpen size={20} className="text-primary" />}
                label="Add Book"
                onClick={() => navigate("/books")}
              />
              <QuickActionButton
                icon={<FolderOpen size={20} className="text-primary" />}
                label="Add Category"
                onClick={() => navigate("/categories")}
              />
              <QuickActionButton
                icon={<Plus size={20} className="text-primary" />}
                label="Issue Book"
                onClick={() => navigate("/issue-book")}
              />
              <QuickActionButton
                icon={<ArrowRight size={20} className="text-primary" />}
                label="View Issued Log"
                onClick={() => navigate("/issue-log")}
              />
            </div>
          </div>
        </>
      ) : null}
    </DashboardLayout>
  );
}
