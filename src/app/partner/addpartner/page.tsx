"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LuCloudUpload } from "react-icons/lu";
import axios from "axios";
import { BASE_URL } from "@/config/config";
import { createPartner } from "@/api/partner";

export default function AddPartnerPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    sequence: 0,
    image: "",
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // ✅ Handle input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "sequence" ? Number(value) : value,
    }));
  };

  // ✅ Handle image file select
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  // ✅ Trigger file input when box clicked
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // ✅ Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageKey = "";

      // ✅ Upload image first
      if (file) {
        const formDataImg = new FormData();
        formDataImg.append("partnerImage", file); // ✅ Correct key name

        const uploadRes = await axios.post(
          `${BASE_URL}/api/web/v1/files/upload/partnerImage`,
          formDataImg,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        imageKey = uploadRes.data?.key || uploadRes.data?.data?.key || ""; // handle both API shapes
      }

      // ✅ Create partner
      const payload = {
        ...formData,
        image: imageKey,
      };

      await createPartner(payload);
      alert("✅ Partner added successfully!");
      router.push("/partner/listpartner");
    } catch (err: any) {
      console.error("Upload or creation failed:", err);
      alert("❌ Error adding partner");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Add Partner
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="font-semibold">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="font-semibold">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
              rows={3}
            />
          </div>

          {/* Sequence */}
          <div>
            <label className="font-semibold">Sequence</label>
            <input
              type="number"
              name="sequence"
              value={formData.sequence}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="font-semibold block mb-2">Upload Image</label>
            <div
              className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-blue-400"
              onClick={handleUploadClick}
            >
              <LuCloudUpload className="text-3xl mx-auto text-gray-500" />
              <p className="text-gray-600 mt-2">Click to upload image</p>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </div>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 rounded-lg w-full object-cover"
              />
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700"
          >
            {loading ? "Saving..." : "Add Partner"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
