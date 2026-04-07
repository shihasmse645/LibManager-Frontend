import React, { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { DataTable } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { booksAPI } from "@/services/api";
import { Plus, Search } from "lucide-react";
import { Book } from "@/models/book";
import { categoriesAPI } from "@/services/api";
import { Category } from "@/models/category";
// interface Book {
//   id: number;
//   title: string;
//   author: string;
//   isbn?: string | null;
//   category_id: number;
//   category?: { name: string };
//   total_copies: number;
//   shelf_location?: string | null;
//   description?: string | null;
// }
export default function Books() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    isbn: "",
    category_id: "",
    total_copies: "",
    // available_copies: "",
    shelf_location: "",
    description: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, []);

  const fetchBooks = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await booksAPI.getBooks();
      setBooks(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch books");
    } finally {
      setIsLoading(false);
    }
  };
  const fetchCategories = async () => {
    try {
      const res = await categoriesAPI.getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  };



  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.title) errors.title = "Title is required";
    if (!formData.author) errors.author = "Author is required";
    // if (!formData.isbn) errors.isbn = "ISBN is required";
    if (!formData.category_id) errors.category_id = "Category is required";
    if (!formData.total_copies) errors.total_copies = "Total copies is required";
    // if (!formData.available_copies) errors.available_copies = "Available copies is required";
    // if (!formData.shelf_location) errors.shelf_location = "Shelf location is required";
    if (parseInt(formData.total_copies) < 1) {
      errors.total_copies = "Total copies must be at least 1";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const data = {
        ...formData,
        total_copies: parseInt(formData.total_copies),
        // available_copies: parseInt(formData.available_copies),
        category_id: parseInt(formData.category_id),
      };

      if (editingId) {
        await booksAPI.updateBook(editingId, data);
      } else {
        await booksAPI.createBook(data);
      }
      await fetchBooks();
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({
        title: "",
        author: "",
        isbn: "",
        category_id: "",
        total_copies: "",
        // available_copies: "",
        shelf_location: "",
        description: "",
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save book");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (book: Book) => {
    setEditingId(book.id);
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category_id: String(book.category_id),
      total_copies: String(book.total_copies),
      // available_copies: String(book.available_copies),
      shelf_location: book.shelf_location,
      description: book.description || "",
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (book: Book) => {
    try {
      await booksAPI.deleteBook(book.id);
      await fetchBooks();
      setConfirmDelete(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete book");
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      // book.isbn.includes(searchTerm)
      (book.isbn || "").includes(searchTerm)
  );

  const columns = [
    { header: "Title", accessor: "title" as const },
    { header: "Author", accessor: "author" as const },
    { header: "ISBN", accessor: "isbn" as const },
    { header: "Category", accessor: (row: Book) => row.category?.name || "-" },
    // {
    //   header: "Available",
    //   accessor: (row: Book) => (
    //     <StatusBadge
    //       status={row.available_copies > 0 ? "available" : "unavailable"}
    //       label={`${row.available_copies}/${row.total_copies}`}
    //     />
    //   ),
    // },
    { header: "Shelf", accessor: "shelf_location" as const },
  ];

  return (
    <DashboardLayout title="Books" description="Manage your book inventory">
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="w-full sm:max-w-xs relative">
          <Search size={18} className="absolute left-3 top-2.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search books..."
            className="input-base pl-10 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setEditingId(null);
            setFormData({
              title: "",
              author: "",
              isbn: "",
              category_id: "",
              total_copies: "",
              // available_copies: "",
              shelf_location: "",
              description: "",
            });
            setFormErrors({});
            setIsModalOpen(true);
          }}
        >
          <Plus size={18} />
          Add Book
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={filteredBooks}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={(book) => setConfirmDelete(book.id)}
      />

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Edit Book" : "Add New Book"}
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setFormData({
            title: "",
            author: "",
            isbn: "",
            category_id: "",
            total_copies: "",
            // available_copies: "",
            shelf_location: "",
            description: "",
          });
          setFormErrors({});
        }}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Book Title"
            type="text"
            placeholder="Enter book title"
            value={formData.title}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, title: e.target.value }));
              if (formErrors.title) setFormErrors((prev) => ({ ...prev, title: "" }));
            }}
            error={formErrors.title}
            required
          />
          <Input
            label="Description"
            type="text"
            placeholder="Enter description (optional)"
            value={formData.description || ""}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, description: e.target.value }));
            }}
          />
          <Input
            label="Author"
            type="text"
            placeholder="Enter author name"
            value={formData.author}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, author: e.target.value }));
              if (formErrors.author) setFormErrors((prev) => ({ ...prev, author: "" }));
            }}
            error={formErrors.author}
            required
          />

          <Input
            label="ISBN"
            type="text"
            placeholder="Enter ISBN"
            value={formData.isbn}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, isbn: e.target.value }));
              if (formErrors.isbn) setFormErrors((prev) => ({ ...prev, isbn: "" }));
            }}
            error={formErrors.isbn}
          // required
          />
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              className="input-base w-full"
              value={formData.category_id}
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  category_id: e.target.value,
                }));
                if (formErrors.category_id) {
                  setFormErrors((prev) => ({ ...prev, category_id: "" }));
                }
              }}
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {formErrors.category_id && (
              <p className="text-sm text-red-500 mt-1">{formErrors.category_id}</p>
            )}
          </div>
          {/* <Input
            label="Category ID"
            type="number"
            placeholder="Enter category ID"
            value={formData.category_id}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, category_id: e.target.value }));
              if (formErrors.category_id)
                setFormErrors((prev) => ({ ...prev, category_id: "" }));
            }}
            error={formErrors.category_id}
            required
          /> */}

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Total Copies"
              type="number"
              min={1}
              placeholder="Total copies"
              value={formData.total_copies}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, total_copies: e.target.value }));
                if (formErrors.total_copies)
                  setFormErrors((prev) => ({ ...prev, total_copies: "" }));
              }}
              error={formErrors.total_copies}
              required
            />
            <Input
              label="Shelf Location"
              type="text"
              placeholder="e.g., A1, B3, etc."
              value={formData.shelf_location}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, shelf_location: e.target.value }));
                if (formErrors.shelf_location)
                  setFormErrors((prev) => ({ ...prev, shelf_location: "" }));
              }}
              error={formErrors.shelf_location}
            // required
            />
            {/* <Input
              label="Available Copies"
              type="number"
              placeholder="Available copies"
              value={formData.available_copies}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, available_copies: e.target.value }));
                if (formErrors.available_copies)
                  setFormErrors((prev) => ({ ...prev, available_copies: "" }));
              }}
              error={formErrors.available_copies}
              required
            /> */}
          </div>

          {/* <Input
            label="Shelf Location"
            type="text"
            placeholder="e.g., A1, B3, etc."
            value={formData.shelf_location}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, shelf_location: e.target.value }));
              if (formErrors.shelf_location)
                setFormErrors((prev) => ({ ...prev, shelf_location: "" }));
            }}
            error={formErrors.shelf_location}
            required
          /> */}

          <div className="flex gap-3 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                setEditingId(null);
                setFormData({
                  title: "",
                  author: "",
                  isbn: "",
                  category_id: "",
                  total_copies: "",
                  // available_copies: "",
                  shelf_location: "",
                  description: "",
                });
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>
              {editingId ? "Update" : "Create"} Book
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={confirmDelete !== null}
        title="Delete Book"
        onClose={() => setConfirmDelete(null)}
        size="sm"
      >
        <p className="text-muted-foreground mb-6">
          Are you sure you want to delete this book? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => setConfirmDelete(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              const book = books.find((b) => b.id === confirmDelete);
              if (book) handleDelete(book);
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
