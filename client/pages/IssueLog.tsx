import React, { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { StatusBadge } from "@/components/StatusBadge";
import { issueAPI } from "@/services/api";
import { IssuedBook } from "@/models/issue";



export default function IssueLog() {
  const [issues, setIssues] = useState<IssuedBook[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await issueAPI.getIssues();
      setIssues(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch issue log");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (issue: IssuedBook) => {
    if (issue.return_date) {
      return <StatusBadge status="returned" label="Returned" />;
    }

    const today = new Date();
    const dueDate = new Date(issue.due_date);

    if (today > dueDate) {
      const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
      return <StatusBadge status="overdue" label={`${daysOverdue} days overdue`} />;
    }

    return <StatusBadge status="issued" label="Issued" />;
  };

  const filteredIssues = issues.filter((issue) =>
    [
      issue.book?.title,
      issue.student_name,
      issue.student_identifier,
      issue.book?.isbn,
    ]
      .filter(Boolean)
      .some((field) => field?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <DashboardLayout
      title="Issue Log"
      description="View the complete history of all book issuance and returns"
    >
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by book, student name, or ID..."
          className="input-base w-full max-w-xs"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Book Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Student
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Student ID
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Issue Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Due Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Return Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Status
                </th>
                {issues.some((i) => i.fine_amount) && (
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Fine
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
                    </div>
                  </td>
                </tr>
              ) : filteredIssues.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-muted-foreground">
                    No issues found
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue) => (
                  <tr key={issue.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium">{issue.book?.title || "-"}</td>
                    <td className="px-6 py-4 text-sm">{issue.student_name}</td>
                    <td className="px-6 py-4 text-sm">{issue.student_identifier}</td>
                    <td className="px-6 py-4 text-sm">{issue.issue_date}</td>
                    <td className="px-6 py-4 text-sm">{issue.due_date}</td>
                    <td className="px-6 py-4 text-sm">
                      {issue.return_date || <span className="text-muted-foreground">-</span>}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(issue)}</td>
                    {issues.some((i) => i.fine_amount) && (
                      <td className="px-6 py-4 text-sm">
                        {issue.fine_amount ? (
                          <span className="font-medium text-destructive">
                            ₹{Number(issue.fine_amount).toFixed(2)}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
