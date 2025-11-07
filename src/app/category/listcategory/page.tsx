"use client";

import { useState, useEffect } from "react";
import {
  FiEdit,
  FiTrash2,
  FiEye,
  FiPlus,
  FiSearch,
  FiFilter,
} from "react-icons/fi";
import Link from "next/link";
import { getCategories, deleteCategory, updateCategory, CLOUDFRONT_URL } from "@/api";

type Category = {
  _id: string;
  name: string;
  description?: string;
  image: string;
  createdAt?: string;
};

export default function CategoryListPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);

  // Fetch Categories on Mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await getCategories();
        if (response?.data) {
          setCategories(response.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        alert("Failed to fetch categories — please check your backend connection");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Delete Category
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    setLoadingId(id);

    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((cat) => cat._id !== id));
      alert("Category deleted successfully ✅");
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category ❌");
    } finally {
      setLoadingId(null);
    }
  };

  // Open Edit Modal
  const openEditModal = (category: Category) => {
    setEditCategory({ ...category });
    setIsEditing(true);
  };

  // Update Category
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCategory) return;

    try {
      const response = await updateCategory(editCategory._id, {
        name: editCategory.name,
        description: editCategory.description,
      });

      if (response) {
        alert("Category updated successfully ✅");
        setCategories((prev) =>
          prev.map((cat) =>
            cat._id === editCategory._id ? editCategory : cat
          )
        );
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating category:", error);
      alert("Failed to update category ❌");
    }
  };

  // Filtered Categories
  const filteredCategories = categories.filter(
    (cat) =>
      cat.name?.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterType === "All" || cat.name === filterType)
  );

  // Format Date
  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center items-center">
        <div className="text-gray-500 text-lg">Loading categories...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-lg p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Categories</h2>
            <p className="text-gray-500 text-sm">
              Manage and track your product categories.
            </p>
          </div>
          <Link
            href="/category/addcategory"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Category
          </Link>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
            <FiFilter className="text-gray-600" />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg text-sm md:text-base">
            <thead className="bg-blue-600 text-white uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-center">Created At</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 divide-y divide-gray-200">
              {filteredCategories.map((cat) => (
                <tr key={cat._id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <img
                      src={`${CLOUDFRONT_URL}/${cat.image}`}
                      alt={cat.name}
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium">{cat.name}</td>
                  <td className="py-3 px-4">{cat.description || "—"}</td>
                  <td className="py-3 px-4 text-center">
                    {formatDate(cat.createdAt)}
                  </td>
                  <td className="py-3 px-4 text-center space-x-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <FiEye size={18} />
                    </button>
                    <button
                      onClick={() => openEditModal(cat)}
                      className="text-yellow-500 hover:text-yellow-700"
                    >
                      <FiEdit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50"
                      disabled={loadingId === cat._id}
                    >
                      {loadingId === cat._id ? "..." : <FiTrash2 size={18} />}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-5 text-center text-gray-500 italic">
                    {categories.length === 0 ? "No categories found" : "No categories match your search"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && editCategory && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-lg">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              ✏️ Edit Category
            </h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={editCategory.name}
                  onChange={(e) =>
                    setEditCategory({ ...editCategory, name: e.target.value })
                  }
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Description
                </label>
                <textarea
                  value={editCategory.description || ""}
                  onChange={(e) =>
                    setEditCategory({
                      ...editCategory,
                      description: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-black"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
