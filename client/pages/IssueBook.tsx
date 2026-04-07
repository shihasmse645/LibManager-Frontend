// import React, { useEffect, useState } from "react";
// import { DashboardLayout } from "@/components/DashboardLayout";
// import { Button } from "@/components/Button";
// import { Modal } from "@/components/Modal";
// import { Input } from "@/components/Input";
// import { issueAPI, booksAPI } from "@/services/api";
// import { Plus } from "lucide-react";


// interface Book {
//   id: number;
//   title: string;
//   author: string;
//   isbn: string;
//   available_copies: number;
// }

// interface IssuedBook {
//   id: number;
//   book_id: number;
//   book?: { title: string; isbn: string };
//   student_name: string;
//   student_identifier: string;
//   issue_date: string;
//   due_date: string;
//   return_date: string | null;
//   status: string;
// }

// export default function IssueBook() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [activeTab, setActiveTab] = useState<"issue">("issue");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formErrors, setFormErrors] = useState<Record<string, string>>({});

//   const [issueForm, setIssueForm] = useState({
//     book_id: "",
//     student_name: "",
//     student_identifier: "",
//     issue_date: "",
//     due_date: "",
//   });


//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     setIsLoading(true);
//     setError("");
//     try {
//       const [booksRes, issuesRes] = await Promise.all([
//         booksAPI.getBooks(),
//         issueAPI.getIssues(),
//       ]);
//       setBooks(booksRes.data);
//       setIssuedBooks(issuesRes.data);
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Failed to fetch data");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const validateIssueForm = () => {
//     const errors: Record<string, string> = {};
//     if (!issueForm.book_id) errors.book_id = "Book is required";
//     if (!issueForm.student_name) errors.student_name = "Student name is required";
//     if (!issueForm.student_identifier)
//       errors.student_identifier = "Student identifier is required";
//     if (!issueForm.issue_date) errors.issue_date = "Issue date is required";
//     if (!issueForm.due_date) errors.due_date = "Due date is required";
//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };



//   const handleIssueSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateIssueForm()) return;

//     setIsSubmitting(true);
//     try {
//       await issueAPI.issueBook(issueForm);
//       await fetchData();
//       setIsModalOpen(false);
//       setIssueForm({
//         book_id: "",
//         student_name: "",
//         student_identifier: "",
//         issue_date: "",
//         due_date: "",
//       });
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Failed to issue book");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };


//   const handleReturn = async (issueId: number) => {
//     const confirm = window.confirm("Are you sure you want to return this book?");
//     if (!confirm) return;

//     try {
//       await issueAPI.returnBook({ issue_id: issueId }); // ✅ correct key
//       await fetchData();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Failed to return book");
//     }
//   };
//   const pendingIssues = issuedBooks.filter((issue) => !issue.return_date);

//   return (
//     <DashboardLayout title="Issue & Return Desk" description="Manage book issuance and returns">
//       {error && (
//         <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
//           <p className="text-sm text-destructive">{error}</p>
//         </div>
//       )}

//       {/* Tabs */}
//       <div className="mb-6 flex gap-2">
//         <button
//           onClick={() => {
//             setActiveTab("issue");
//             setIsModalOpen(false);
//           }}
//           className={`px-4 py-2 rounded-lg font-medium transition-all ${activeTab === "issue"
//             ? "bg-primary text-white"
//             : "bg-muted text-muted-foreground hover:bg-muted/80"
//             }`}
//         >
//           <Plus size={18} className="inline mr-2" />
//           Issue Book
//         </button>
//       </div>

//       {/* Issue Tab */}
//       {activeTab === "issue" && (
//         <div className="card-base">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-foreground">Issue a Book</h2>
//             <Button
//               variant="primary"
//               onClick={() => setIsModalOpen(true)}
//               disabled={isLoading}
//             >
//               <Plus size={18} />
//               Issue New Book
//             </Button>
//           </div>

//           {/* Pending Issues Table */}
//           <div>
//             <h3 className="text-lg font-semibold mb-4 text-foreground">Pending Issues</h3>
//             <div className="overflow-x-auto border border-border rounded-lg">
//               <table className="w-full">
//                 <thead>
//                   <tr className="border-b border-border bg-muted/50">
//                     <th className="px-6 py-4 text-left text-sm font-semibold">Book</th>
//                     <th className="px-6 py-4 text-left text-sm font-semibold">Student</th>
//                     <th className="px-6 py-4 text-left text-sm font-semibold">Issue Date</th>
//                     <th className="px-6 py-4 text-left text-sm font-semibold">Due Date</th>
//                     <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {isLoading ? (
//                     <tr>
//                       <td colSpan={5} className="px-6 py-8">
//                         <div className="flex justify-center">
//                           <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
//                         </div>
//                       </td>
//                     </tr>
//                   ) : pendingIssues.length === 0 ? (
//                     <tr>
//                       <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
//                         No pending issues
//                       </td>
//                     </tr>
//                   ) : (
//                     pendingIssues.map((issue) => (
//                       <tr key={issue.id} className="border-b border-border hover:bg-muted/30">
//                         <td className="px-6 py-4 text-sm">{issue.book?.title || "-"}</td>
//                         <td className="px-6 py-4 text-sm">{issue.student_name}</td>
//                         <td className="px-6 py-4 text-sm">{issue.issue_date}</td>
//                         <td className="px-6 py-4 text-sm">{issue.due_date}</td>
//                         <td className="px-6 py-4">
//                           <Button
//                             variant="outline"
//                             onClick={() => handleReturn(issue.id)}
//                           >
//                             Return
//                           </Button>
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}


//       {/* Issue Modal */}
//       <Modal
//         isOpen={isModalOpen && activeTab === "issue"}
//         title="Issue a Book"
//         onClose={() => {
//           setIsModalOpen(false);
//           setIssueForm({
//             book_id: "",
//             student_name: "",
//             student_identifier: "",
//             issue_date: "",
//             due_date: "",
//           });
//           setFormErrors({});
//         }}
//       >
//         <form onSubmit={handleIssueSubmit} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium text-foreground">
//               Book
//               <span className="text-destructive ml-1">*</span>
//             </label>
//             <select
//               value={issueForm.book_id}
//               onChange={(e) => {
//                 setIssueForm((prev) => ({ ...prev, book_id: e.target.value }));
//                 if (formErrors.book_id) setFormErrors((prev) => ({ ...prev, book_id: "" }));
//               }}
//               className="input-base mt-1.5 w-full"
//               required
//             >
//               <option value="">Select a book</option>
//               {books
//                 .filter((b) => b.available_copies > 0)
//                 .map((book) => (
//                   <option key={book.id} value={book.id}>
//                     {book.title} ({book.available_copies} available)
//                   </option>
//                 ))}
//             </select>
//             {formErrors.book_id && <p className="text-xs text-destructive mt-1">{formErrors.book_id}</p>}
//           </div>

//           <Input
//             label="Student Name"
//             type="text"
//             placeholder="Enter student name"
//             value={issueForm.student_name}
//             onChange={(e) => {
//               setIssueForm((prev) => ({ ...prev, student_name: e.target.value }));
//               if (formErrors.student_name)
//                 setFormErrors((prev) => ({ ...prev, student_name: "" }));
//             }}
//             error={formErrors.student_name}
//             required
//           />

//           <Input
//             label="Student Identifier"
//             type="text"
//             placeholder="Student ID or Roll Number"
//             value={issueForm.student_identifier}
//             onChange={(e) => {
//               setIssueForm((prev) => ({ ...prev, student_identifier: e.target.value }));
//               if (formErrors.student_identifier)
//                 setFormErrors((prev) => ({ ...prev, student_identifier: "" }));
//             }}
//             error={formErrors.student_identifier}
//             required
//           />

//           <Input
//             label="Issue Date"
//             type="date"
//             value={issueForm.issue_date}
//             onChange={(e) => {
//               setIssueForm((prev) => ({ ...prev, issue_date: e.target.value }));
//               if (formErrors.issue_date) setFormErrors((prev) => ({ ...prev, issue_date: "" }));
//             }}
//             error={formErrors.issue_date}
//             required
//           />

//           <Input
//             label="Due Date"
//             type="date"
//             value={issueForm.due_date}
//             onChange={(e) => {
//               setIssueForm((prev) => ({ ...prev, due_date: e.target.value }));
//               if (formErrors.due_date) setFormErrors((prev) => ({ ...prev, due_date: "" }));
//             }}
//             error={formErrors.due_date}
//             required
//           />

//           <div className="flex gap-3 justify-end pt-4">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 setIssueForm({
//                   book_id: "",
//                   student_name: "",
//                   student_identifier: "",
//                   issue_date: "",
//                   due_date: "",
//                 });
//               }}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" variant="primary" isLoading={isSubmitting}>
//               Issue Book
//             </Button>
//           </div>
//         </form>
//       </Modal>
//     </DashboardLayout>
//   );
// }
import React, { useEffect, useState, useCallback } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { issueAPI, booksAPI } from "@/services/api";
import { Plus, RefreshCw } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  available_copies: number;
}

interface IssuedBook {
  id: number;
  book_id: number;
  book?: {
    title: string;
    isbn: string;
  };
  student_name: string;
  student_identifier: string;
  issue_date: string;
  due_date: string;
  return_date: string | null;
  status?: string;
}

export default function IssueBook() {
  const [books, setBooks] = useState<Book[]>([]);
  const [issuedBooks, setIssuedBooks] = useState<IssuedBook[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string>("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [issueForm, setIssueForm] = useState({
    book_id: "",
    student_name: "",
    student_identifier: "",
    issue_date: "",
    due_date: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Fetch all data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const [booksRes, issuesRes] = await Promise.all([
        booksAPI.getBooks(),
        issueAPI.getIssues(),
      ]);

      setBooks(booksRes.data || []);
      setIssuedBooks(issuesRes.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-fill issue date with today and due date + 14 days
  const resetForm = useCallback(() => {
    const today = new Date().toISOString().split("T")[0];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    setIssueForm({
      book_id: "",
      student_name: "",
      student_identifier: "",
      issue_date: today,
      due_date: dueDate.toISOString().split("T")[0],
    });
    setFormErrors({});
  }, []);

  const validateIssueForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!issueForm.book_id) errors.book_id = "Please select a book";
    if (!issueForm.student_name.trim()) errors.student_name = "Student name is required";
    if (!issueForm.student_identifier.trim())
      errors.student_identifier = "Student identifier is required";
    if (!issueForm.issue_date) errors.issue_date = "Issue date is required";
    if (!issueForm.due_date) errors.due_date = "Due date is required";
    if (issueForm.issue_date && issueForm.due_date && issueForm.issue_date > issueForm.due_date) {
      errors.due_date = "Due date cannot be before issue date";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleIssueSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateIssueForm()) return;

    setIsSubmitting(true);
    setError("");

    try {
      await issueAPI.issueBook(issueForm);
      await fetchData(); // Refresh data
      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to issue book");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReturn = async (issueId: number) => {
    if (!window.confirm("Are you sure you want to mark this book as returned?")) return;

    try {
      await issueAPI.returnBook({ issue_id: issueId });
      await fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to return book");
    }
  };

  const pendingIssues = issuedBooks.filter((issue) => !issue.return_date);

  // Open modal with fresh form
  const openIssueModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  return (
    <DashboardLayout title="Issue & Return Desk" description="Manage book issuance and returns">
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
          {error}
        </div>
      )}

      <div className="card-base">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Issue a Book</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {pendingIssues.length} book{pendingIssues.length !== 1 ? "s" : ""} currently issued
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={fetchData}
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
              Refresh
            </Button>

            <Button variant="primary" onClick={openIssueModal} disabled={isLoading}>
              <Plus size={18} className="mr-2" />
              Issue New Book
            </Button>
          </div>
        </div>

        {/* Pending Issues Table */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
            Pending Issues
            {pendingIssues.length > 0 && (
              <span className="text-sm font-normal text-muted-foreground">
                ({pendingIssues.length})
              </span>
            )}
          </h3>

          <div className="overflow-x-auto border border-border rounded-lg">
            <table className="w-full min-w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold">Book Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Identifier</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Issue Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Due Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold w-32">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                      </div>
                      <p className="text-muted-foreground mt-3">Loading issues...</p>
                    </td>
                  </tr>
                ) : pendingIssues.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      No pending book issues
                    </td>
                  </tr>
                ) : (
                  pendingIssues.map((issue) => (
                    <tr key={issue.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium">
                        {issue.book?.title || "Unknown Book"}
                      </td>
                      <td className="px-6 py-4 text-sm">{issue.student_name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {issue.student_identifier}
                      </td>
                      <td className="px-6 py-4 text-sm">{issue.issue_date}</td>
                      <td className="px-6 py-4 text-sm">
                        {issue.due_date}
                        {new Date(issue.due_date) < new Date() && (
                          <span className="ml-2 text-xs text-destructive font-medium">Overdue</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReturn(issue.id)}
                        >
                          Return
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Issue Book Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Issue New Book"
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
      >
        <form onSubmit={handleIssueSubmit} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1.5">
              Select Book <span className="text-destructive">*</span>
            </label>
            <select
              value={issueForm.book_id}
              onChange={(e) => {
                setIssueForm((prev) => ({ ...prev, book_id: e.target.value }));
                if (formErrors.book_id) setFormErrors((prev) => ({ ...prev, book_id: "" }));
              }}
              className="input-base w-full"
              required
            >
              <option value="">Select a book with available copies</option>
              {books
                .filter((b) => b.available_copies > 0)
                .map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.title} — {book.author} ({book.available_copies} available)
                  </option>
                ))}
            </select>
            {formErrors.book_id && (
              <p className="text-xs text-destructive mt-1">{formErrors.book_id}</p>
            )}
          </div>

          <Input
            label="Student Name"
            type="text"
            placeholder="Full name of student"
            value={issueForm.student_name}
            onChange={(e) => {
              setIssueForm((prev) => ({ ...prev, student_name: e.target.value }));
              if (formErrors.student_name)
                setFormErrors((prev) => ({ ...prev, student_name: "" }));
            }}
            error={formErrors.student_name}
            required
          />

          <Input
            label="Student Identifier"
            type="text"
            placeholder="Roll number / Admission number / ID"
            value={issueForm.student_identifier}
            onChange={(e) => {
              setIssueForm((prev) => ({ ...prev, student_identifier: e.target.value }));
              if (formErrors.student_identifier)
                setFormErrors((prev) => ({ ...prev, student_identifier: "" }));
            }}
            error={formErrors.student_identifier}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Issue Date"
              type="date"
              value={issueForm.issue_date}
              onChange={(e) => {
                setIssueForm((prev) => ({ ...prev, issue_date: e.target.value }));
                if (formErrors.issue_date) setFormErrors((prev) => ({ ...prev, issue_date: "" }));
              }}
              error={formErrors.issue_date}
              required
            />

            <Input
              label="Due Date"
              type="date"
              value={issueForm.due_date}
              onChange={(e) => {
                setIssueForm((prev) => ({ ...prev, due_date: e.target.value }));
                if (formErrors.due_date) setFormErrors((prev) => ({ ...prev, due_date: "" }));
              }}
              error={formErrors.due_date}
              required
            />
          </div>

          <div className="flex gap-3 justify-end pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>
              Issue Book
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}