"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiEdit, FiTrash2, FiPlus, FiSave, FiX } from "react-icons/fi";
import Link from "next/link";
import {
  getPartners,
  deletePartner,
  updatePartner,
  uploadPartnerImage,
} from "@/api/partner";
import { CLOUDFRONT_URL } from "@/config/config";

export default function PartnerListPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>({
    title: "",
    description: "",
    sequence: 0,
    image: "",
    
  });

  // ✅ Fetch partners
  const fetchPartners = async () => {
    setLoading(true);
    try {
      const res = await getPartners();
      const list = Array.isArray(res) ? res : res?.data || [];
      setPartners(list);
    } catch (err) {
      console.error(err);
      alert("Failed to load partners");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartners();
  }, []);

  // ✅ Handle delete
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this partner?")) return;
    try {
      await deletePartner(id);
      fetchPartners();
    } catch (err) {
      console.error(err);
      alert("Failed to delete partner");
    }
  };

  // ✅ Handle edit click
  const handleEditClick = (partner: any) => {
    setEditingId(partner._id);
    setEditForm({
      title: partner.title,
      description: partner.description,
      sequence: partner.sequence,
      image: partner.image,
      
    });
  };

  // ✅ Cancel edit
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", description: "", image: "", sequence: 0 });
  };

  // ✅ Save changes (PUT)
  const handleSaveEdit = async (id: string) => {
    try {
      await updatePartner(id, editForm);
      setEditingId(null);
      fetchPartners();
    } catch (err) {
      console.error(err);
      alert("Failed to update partner");
    }
  };

  // ✅ Handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await uploadPartnerImage(file);
      setEditForm((prev: any) => ({ ...prev, image: res.key }));
    } catch (err) {
      console.error(err);
      alert("Image upload failed");
    }
  };

  // ✅ Search filter
  const filtered = Array.isArray(partners)
    ? partners.filter((p) =>
        p.title?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-sm"
      >
        {/* === HEADER === */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Partners</h1>
            <p className="text-gray-500 text-sm">
              Manage your partner list and details.
            </p>
          </div>

          <Link
            href="/partner/addpartner"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            <FiPlus /> Add Partner
          </Link>
        </div>

        {/* === SEARCH BAR === */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
          <input
            type="text"
            placeholder="Search partners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-1/3 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* === TABLE === */}
        {loading ? (
          <p className="text-center text-gray-500">Loading partners...</p>
        ) : (
          <div className="overflow-x-auto border rounded-xl">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">#</th>
                  <th className="p-3 text-left">Image</th>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Description</th>
                  <th className="p-3 text-left">Sequence</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p._id} className="border-t hover:bg-gray-50">
                    <td className="p-3">{i + 1}</td>
                    <td className="p-3">
                      {editingId === p._id ? (
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                      ) : p.image ? (
                        <img
                          src={`${CLOUDFRONT_URL}/${p.image}`}
                          alt={p.title}
                          className="w-12 h-12 rounded-md object-cover"
                        />
                      ) : (
                        <span className="text-gray-400">No Image</span>
                      )}
                    </td>

                    <td className="p-3">
                      {editingId === p._id ? (
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) =>
                            setEditForm({ ...editForm, title: e.target.value })
                          }
                          className="border px-2 py-1 rounded-md w-full"
                        />
                      ) : (
                        <span className="font-semibold">{p.title}</span>
                      )}
                    </td>

                    <td className="p-3">
                      {editingId === p._id ? (
                        <textarea
                          value={editForm.description}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              description: e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded-md w-full"
                        />
                      ) : (
                        <span className="text-gray-600">{p.description}</span>
                      )}
                    </td>

                    <td className="p-3 text-center">
                      {editingId === p._id ? (
                        <input
                          type="number"
                          value={editForm.sequence}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              sequence: parseInt(e.target.value),
                            })
                          }
                          className="border px-2 py-1 rounded-md w-20 text-center"
                        />
                      ) : (
                        p.sequence
                      )}
                    </td>

                    <td className="p-3 text-center">
                      {editingId === p._id ? (
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleSaveEdit(p._id)}
                            className="text-green-600 hover:text-green-800"
                          >
                            <FiSave />
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            <FiX />
                          </button>
                        </div>
                      ) : (
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <FiEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(p._id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </div>
  );
}
