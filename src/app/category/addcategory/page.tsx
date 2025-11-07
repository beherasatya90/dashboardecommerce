"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LuCloudUpload } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { createCategory, uploadCategoryImage, CLOUDFRONT_URL } from "@/api";

export default function AddCategoryPage() {
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const router = useRouter();

  // Handle image select and preview
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Extract image key from upload response
  const extractImageKey = (response: any): string | null => {
    if (response?.data?.key) return response.data.key;
    if (response?.data?.imageKey) return response.data.imageKey;
    if (response?.key) return response.key;
    return null;
  };

  // Submit category form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryName || !imageFile) {
      setMessage({ type: "error", text: "Please fill all required fields." });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      // 1. Upload image and get key
      const uploadResponse = await uploadCategoryImage(imageFile);
      const imageKey = extractImageKey(uploadResponse);

      if (!imageKey) {
        setMessage({
          type: "error",
          text: "Failed to upload image. Please try again.",
        });
        setIsSubmitting(false);
        return;
      }

      // 2. Save category data
      const categoryData = {
        name: categoryName,
        description: description || undefined,
        image: imageKey,
      };

      const response = await createCategory(categoryData);

      setMessage({
        type: "success",
        text: response?.message || "Category added successfully! ✅",
      });

      // Reset form
      setCategoryName("");
      setDescription("");
      setImageFile(null);
      setImagePreview(null);

      // Redirect after success
      setTimeout(() => router.push("/category/listcategory"), 1500);
    } catch (error: any) {
      console.error("Error adding category:", error);
      setMessage({
        type: "error",
        text: error?.response?.data?.message || error?.message || "Failed to add category.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-3xl"
      >
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🏷️ Add New Category
        </h1>

        {/* Success / Error Message */}
        {message && (
          <div
            className={`mb-4 text-center rounded-lg px-4 py-2 font-medium ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Category Name */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Category Name <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="md:col-span-3">
              <input
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
                placeholder="Enter category name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black"
              />
            </div>
          </div>

          {/* Description */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Description
            </label>
            <div className="md:col-span-3">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Enter category description"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black resize-none"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Upload Image <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="md:col-span-3">
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 transition"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-full w-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center">
                    <LuCloudUpload className="w-10 h-10 text-blue-500 mb-2" />
                    <p className="text-gray-500">
                      Drop your image here or{" "}
                      <span className="text-blue-600 font-medium">click to browse</span>
                    </p>
                  </div>
                )}
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  required
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-2.5 rounded-lg font-medium shadow transition ${
                isSubmitting
                  ? "bg-blue-400 text-white cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
              }`}
            >
              {isSubmitting ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
