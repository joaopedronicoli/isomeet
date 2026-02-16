"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Category {
  id: string;
  name: string;
  icon: string;
  order: number;
  active: boolean;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const data = await fetch("/api/categories").then((r) => r.json());
    setCategories(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  async function addCategory() {
    if (!newName.trim()) return;
    await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName.trim() }),
    });
    setNewName("");
    await loadCategories();
    toast.success("Category added");
  }

  async function deleteCategory(id: string) {
    if (!confirm("Delete this category?")) return;
    await fetch(`/api/categories?id=${id}`, { method: "DELETE" });
    await loadCategories();
    toast.success("Category deleted");
  }

  async function updateCategory(id: string, name: string) {
    await fetch("/api/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name }),
    });
    toast.success("Category updated");
  }

  async function moveCategory(index: number, direction: "up" | "down") {
    const newCats = [...categories];
    const swapIndex = direction === "up" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= newCats.length) return;

    [newCats[index], newCats[swapIndex]] = [newCats[swapIndex], newCats[index]];
    setCategories(newCats);

    await fetch("/api/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        newCats.map((c, i) => ({ id: c.id, order: i }))
      ),
    });
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Categories</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage professional categories shown on the site
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex gap-3">
          <Input
            placeholder="New category name..."
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
          />
          <Button onClick={addCategory}>
            <Plus size={16} className="mr-1" /> Add
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {categories.map((cat, index) => (
          <div
            key={cat.id}
            className="flex items-center gap-3 px-6 py-3 group"
          >
            <div className="flex flex-col">
              <button
                onClick={() => moveCategory(index, "up")}
                className="text-gray-300 hover:text-gray-600 text-xs"
                disabled={index === 0}
              >
                ▲
              </button>
              <button
                onClick={() => moveCategory(index, "down")}
                className="text-gray-300 hover:text-gray-600 text-xs"
                disabled={index === categories.length - 1}
              >
                ▼
              </button>
            </div>
            <GripVertical size={16} className="text-gray-300" />
            <Input
              defaultValue={cat.name}
              className="border-0 shadow-none focus-visible:ring-1"
              onBlur={(e) => {
                if (e.target.value !== cat.name) {
                  updateCategory(cat.id, e.target.value);
                }
              }}
            />
            <span className="text-xs text-gray-400 shrink-0">#{index + 1}</span>
            <Button
              variant="ghost"
              size="sm"
              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700"
              onClick={() => deleteCategory(cat.id)}
            >
              <Trash2 size={14} />
            </Button>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="text-center py-8 text-gray-400">No categories yet</p>
        )}
      </div>
    </div>
  );
}
