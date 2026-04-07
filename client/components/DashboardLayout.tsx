import React from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title,
  description,
}) => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Navbar />

      {/* Main Content */}
      <main className="lg:ml-64 pt-16">
        {/* Page Header */}
        {(title || description) && (
          <div className="px-6 py-6 border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="max-w-7xl">
              {title && <h1 className="text-3xl font-bold text-foreground">{title}</h1>}
              {description && <p className="mt-2 text-muted-foreground">{description}</p>}
            </div>
          </div>
        )}

        {/* Page Content */}
        <div className="px-6 py-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
};
