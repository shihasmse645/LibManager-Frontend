import React, { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { DataTable } from "@/components/DataTable";
import { categoriesAPI } from "@/services/api";
import { Plus, Trash2 } from "lucide-react";
import { Category } from "@/models/category";

// interface Category {
//   id: number;
//   name: string;
//   description: string;
// }

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await categoriesAPI.getCategories();
      setCategories(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch categories");
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name) errors.name = "Name is required";
    if (!formData.description) errors.description = "Description is required";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      if (editingId) {
        await categoriesAPI.updateCategory(editingId, formData.name, formData.description);
      } else {
        await categoriesAPI.createCategory(formData.name, formData.description);
      }
      await fetchCategories();
      setIsModalOpen(false);
      setEditingId(null);
      setFormData({ name: "", description: "" });
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to save category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setFormData({ name: category.name, description: category.description });
    setIsModalOpen(true);
  };

  const handleDelete = async (category: Category) => {
    try {
      await categoriesAPI.deleteCategory(category.id);
      await fetchCategories();
      setConfirmDelete(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete category");
    }
  };

  const columns = [
    { header: "Name", accessor: "name" as const },
    { header: "Description", accessor: "description" as const },
  ];

  return (
    <DashboardLayout
      title="Categories"
      description="Manage your library book categories"
    >
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="mb-6 flex justify-between items-center">
        <div></div>
        <Button
          variant="primary"
          onClick={() => {
            setEditingId(null);
            setFormData({ name: "", description: "" });
            setFormErrors({});
            setIsModalOpen(true);
          }}
        >
          <Plus size={18} />
          Add Category
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={(category) => setConfirmDelete(category.id)}
      />

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        title={editingId ? "Edit Category" : "Add New Category"}
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setFormData({ name: "", description: "" });
          setFormErrors({});
        }}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name"
            type="text"
            placeholder="e.g., Science Fiction"
            value={formData.name}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, name: e.target.value }));
              if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: "" }));
            }}
            error={formErrors.name}
            required
          />

          <Input
            label="Description"
            type="text"
            placeholder="Category description"
            value={formData.description}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, description: e.target.value }));
              if (formErrors.description) setFormErrors((prev) => ({ ...prev, description: "" }));
            }}
            error={formErrors.description}
            required
          />

          <div className="flex gap-3 justify-end pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                setEditingId(null);
                setFormData({ name: "", description: "" });
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>
              {editingId ? "Update" : "Create"} Category
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={confirmDelete !== null}
        title="Delete Category"
        onClose={() => setConfirmDelete(null)}
        size="sm"
      >
        <p className="text-muted-foreground mb-6">
          Are you sure you want to delete this category? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => setConfirmDelete(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              const category = categories.find((c) => c.id === confirmDelete);
              if (category) handleDelete(category);
            }}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
