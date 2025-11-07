"use client";

import { useState, useEffect } from "react";
import { FiEye, FiEdit, FiTrash2, FiFilter, FiSearch, FiPlus } from "react-icons/fi";
import Link from "next/link";
import { getBanners, deleteBanner, CLOUDFRONT_URL } from "@/api";

type Banner = {
  _id: string;
  imageUrl: string;
  title: string;
  text?: string;
  bannerLink?: string;
  textLink?: string;
  textPosition?: string;
  isActive?: boolean;
  createdAt?: string;
};

export default function BannerListPage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // Fetch banners on mount
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const response = await getBanners();
        if (response?.data) {
          setBanners(response.data);
        }
      } catch (error) {
        console.error("Error fetching banners:", error);
        alert("Failed to fetch banners. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  const filtered = banners.filter(
    (b) =>
      b.title?.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categoryFilter === "All" || (categoryFilter === "Active" ? b.isActive : !b.isActive))
  );

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    
    setLoadingId(id);
    try {
      const response = await deleteBanner(id);
      if (response) {
        setBanners((prev) => prev.filter((b) => b._id !== id));
        alert("Banner deleted successfully ✅");
      }
    } catch (error) {
      console.error("Error deleting banner:", error);
      alert("Failed to delete banner ❌");
    } finally {
      setLoadingId(null);
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 flex justify-center items-center py-8 px-4">
        <div className="text-center">
          <div className="text-gray-500 text-lg">Loading banners...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center items-start py-8 px-4">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-md p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Banners</h1>
            <p className="text-sm text-gray-500">Manage and organize your banners here.</p>
          </div>
          <Link
            href="/banner/addbanner"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Banner
          </Link>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search banners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
          >
            <option value="All">All</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
            <FiFilter className="text-gray-600" />
          </button>
        </div>

        {/* Table (Desktop) */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg">
            <thead className="bg-blue-600 text-white text-sm uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Text</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Date</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 divide-y divide-gray-200">
              {filtered.map((b) => (
                <tr key={b._id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <img 
                      src={`${CLOUDFRONT_URL}/${b.imageUrl}`}
                      alt={b.title} 
                      className="w-16 h-16 object-cover rounded-lg" 
                    />
                  </td>
                  <td className="py-3 px-4 font-medium">{b.title}</td>
                  <td className="py-3 px-4">{b.text || "—"}</td>
                  <td className="py-3 px-4 text-center">{b.isActive ? "Active" : "Inactive"}</td>
                  <td className="py-3 px-4 text-center">{formatDate(b.createdAt)}</td>
                  <td className="py-3 px-4 text-center space-x-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <FiEye />
                    </button>
                    <button className="text-yellow-500 hover:text-yellow-700">
                      <FiEdit />
                    </button>
                    <button 
                      onClick={() => handleDelete(b._id)} 
                      disabled={loadingId === b._id}
                      className="text-red-500 hover:text-red-700 disabled:opacity-50"
                    >
                      {loadingId === b._id ? "..." : <FiTrash2 />}
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-5 text-center text-gray-500 italic">
                    {banners.length === 0 ? "No banners found" : "No banners match your search"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card layout (Mobile) */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:hidden">
          {filtered.map((b) => (
            <div key={b._id} className="bg-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <img 
                src={`${CLOUDFRONT_URL}/${b.imageUrl}`}
                alt={b.title} 
                className="w-full h-40 object-cover rounded-lg mb-3" 
              />
              <h3 className="font-semibold text-lg text-gray-800 mb-1">{b.title}</h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{b.text || "—"}</p>
              <p className="text-xs text-gray-500 mb-3">
                {b.isActive ? "✅ Active" : "❌ Inactive"} • 📅 {formatDate(b.createdAt)}
              </p>
              <div className="flex justify-end gap-3">
                <FiEye className="text-blue-600 cursor-pointer" />
                <FiEdit className="text-yellow-600 cursor-pointer" />
                <FiTrash2
                  onClick={() => handleDelete(b._id)}
                  className="text-red-600 cursor-pointer"
                />
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 italic col-span-full">
              {banners.length === 0 ? "No banners found" : "No banners match your search"}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
