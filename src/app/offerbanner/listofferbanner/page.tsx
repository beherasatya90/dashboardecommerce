"use client";

import { useState, useEffect } from "react";
import {
  FiEye,
  FiEdit,
  FiTrash2,
  FiSearch,
  FiFilter,
  FiPlus,
} from "react-icons/fi";
import Link from "next/link";
import {
  getOfferBanner,
  deleteOfferBanner,
  CLOUDFRONT_URL,
} from "@/api/offerbanner";

type OfferBanner = {
  _id: string;
  imageUrl: string;
  imageKey?: string; 
  title: string;
  text?: string;
  bannerLink?: string;
  textLink?: string;
  textPosition?: string;
  isActive?: boolean;
  createdAt?: string;
};

export default function OfferBannerListPage() {
  const [banners, setBanners] = useState<OfferBanner[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // ✅ Fetch all banners
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
       const response = await getOfferBanner();
       if (response?.data) {
          setBanners(response.data);
       }
      } 
      catch (error) {
        console.error("Error fetching offer banners:", error);
        alert("Failed to fetch banners — please check your backend connection");
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // ✅ Delete Banner
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    setLoadingId(id);

    try {
      await deleteOfferBanner(id);
      setBanners((prev) => prev.filter((b) => b._id !== id));
      alert("Banner deleted successfully ✅");
    } catch (error) {
      console.error("Error deleting banner:", error);
      alert("Failed to delete banner ❌");
    } finally {
      setLoadingId(null);
    }
  };

  // ✅ Filter Logic
  const filteredBanners = banners.filter(
    (b) =>
      b.title?.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterType === "All" ||
        (filterType === "Active" ? b.isActive : !b.isActive))
  );

  // ✅ Format Date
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
        <div className="text-gray-500 text-lg">Loading offer banners...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-lg p-6 md:p-10">
        {/* ✅ Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Offer Banners</h2>
            <p className="text-gray-500 text-sm">
              Manage and track your offer banners.
            </p>
          </div>
          <Link
            href="/offerbanner/addofferbanner"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Offer Banner
          </Link>
        </div>

        {/* ✅ Search + Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-6">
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
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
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

        {/* ✅ Table */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg text-sm md:text-base">
            <thead className="bg-blue-600 text-white uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Image Key</th>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Text</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Created At</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 divide-y divide-gray-200">
              {filteredBanners.map((b) => (
                <tr key={b._id} className="hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <img
                      src={`${CLOUDFRONT_URL}${b.imageUrl}`}
                      alt={b.title}
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                  </td>

                  {/* ✅ Display the image key */}
                  <td className="py-3 px-4 text-gray-600">
                    {b.imageKey || b.imageUrl || "—"}
                  </td>

                  <td className="py-3 px-4 font-medium">{b.title}</td>
                  <td className="py-3 px-4">{b.text || "—"}</td>
                  <td className="py-3 px-4 text-center">
                    {b.isActive ? (
                      <span className="text-green-600 font-semibold">Active</span>
                    ) : (
                      <span className="text-red-600 font-semibold">Inactive</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {formatDate(b.createdAt)}
                  </td>
                  <td className="py-3 px-4 text-center space-x-3">
                    <button className="text-blue-600 hover:text-blue-800">
                      <FiEye size={18} />
                    </button>
                    <button className="text-yellow-500 hover:text-yellow-700">
                      <FiEdit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(b._id)}
                      disabled={loadingId === b._id}
                      className="text-red-600 hover:text-red-800 disabled:opacity-50"
                    >
                      {loadingId === b._id ? "..." : <FiTrash2 size={18} />}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredBanners.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-5 text-center text-gray-500 italic"
                  >
                    {banners.length === 0
                      ? "No offer banners found"
                      : "No banners match your search"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
