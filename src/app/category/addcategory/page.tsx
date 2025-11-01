"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LuCloudUpload } from "react-icons/lu";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AddCategoryPage() {
  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [photo, setPhoto] = useState<any>(null);
  const router = useRouter();

  //  Handle image select and preview
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Helper to find key/url in many possible shapes returned by server
  const extractImageKey = (data: any): string | null => {
    if (!data) return null;
    // common shapes
    if (typeof data === "string") return data; // sometimes backend returns direct url string
    if (data.key) return data.key;
    if (data.url) return data.url;
    if (data.location) return data.location;
    if (data.path) return data.path;

    // nested shapes: { data: { key: ... } } or { result: { key: ... } }
    if (data.data) {
      if (typeof data.data === "string") return data.data;
      if (data.data.key) return data.data.key;
      if (data.data.url) return data.data.url;
      if (data.data.location) return data.data.location;
    }
    if (data.result) {
      if (data.result.key) return data.result.key;
      if (data.result.url) return data.result.url;
    }

    return null;
  };

  // 🔹 Upload image to backend & store result in photo state
  const uploadImageToServer = async (): Promise<string | null> => {
    if (!imageFile) return null;

    try {
      const formData = new FormData();
      // NOTE: field name must match backend expectation. Common names: "file", "image", "categoryImage"
      // If your backend expects "file" change below to formData.append("file", imageFile)
      formData.append("categoryImage", imageFile);

      console.debug("Uploading image to backend...", { fileName: imageFile.name });

      const res = await axios.post(
        // change this URL if your backend has a different upload route
        "http://localhost:7001/api/web/v1/files/upload/categoryImage",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.debug("Upload response (raw):", res);
      console.debug("Upload response.data:", res.data);

      // store entire response for UI / debugging
      setPhoto(res.data);

      // try to extract key/url from response
      const key = extractImageKey(res.data);

      if (!key) {
        // If backend responded success but didn't return expected fields,
        // show the full response in UI so you can adjust extractImageKey.
        console.error("Upload succeeded but no key/url found in response:", res.data);
        setMessage({
          type: "error",
          text: "Upload returned unexpected response. Check console logs for details.",
        });
        return null;
      }

      // If key looks like a relative path, convert to proper path if needed (optional)
      return key;
    } catch (err: any) {
      // Detailed logging to help debug
      console.error("Image upload failed (caught):", err);

      // Prefer backend message if available
      const serverData = err?.response?.data;
      const status = err?.response?.status;

      if (serverData) {
        console.error("Server response body:", serverData);
        // Try to read server message
        const serverMsg = serverData.message || serverData.error || JSON.stringify(serverData);
        setMessage({
          type: "error",
          text: `Image upload failed: ${serverMsg} (status ${status})`,
        });
      } else if (err.message) {
        setMessage({ type: "error", text: `Image upload failed: ${err.message}` });
      } else {
        setMessage({ type: "error", text: "Image upload failed: unknown error" });
      }

      return null;
    }
  };

  // 🔹 Submit category form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryName || !description || !imageFile) {
      setMessage({ type: "error", text: "Please fill all required fields." });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      // 1️⃣ Upload image and get key
      const imageKey = await uploadImageToServer();

      if (!imageKey) {
        // uploadImageToServer already set a helpful message and console logs.
        // Stop further processing.
        throw new Error("Image upload did not return a usable key/url.");
      }

      console.debug("Using imageKey for category:", imageKey);

      // 2️⃣ Save category data (JSON body)
      const categoryData = {
        name: categoryName,
        description,
        image: imageKey, // Use uploaded image key or URL returned by upload endpoint
      };

      const response = await axios.post(
        "http://localhost:7001/api/web/v1/categories",
        categoryData
      );

      console.debug("Category create response:", response.data);

      setMessage({
        type: "success",
        text: response.data?.message || "Category added successfully!",
      });

      // Reset form
      setCategoryName("");
      setDescription("");
      setImageFile(null);
      setImagePreview(null);
      setPhoto(null);

      // Redirect after success
      setTimeout(() => router.push("/category/listcategory"), 1000);
    } catch (error: any) {
      // If upload failed earlier, message already set. In other cases, set a helpful message.
      if (!message) {
        console.error("Error adding category:", error);
        setMessage({
          type: "error",
          text: error?.response?.data?.message || error?.message || "Failed to add category.",
        });
      }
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
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">🏷️ Add New Category</h1>

        {/* ✅ Success / Error Message */}
        {message && (
          <div
            className={`mb-4 text-center rounded-lg px-4 py-2 font-medium ${
              message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Category Name */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Product name <span className="text-red-500 ml-1">*</span>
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
              Description <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="md:col-span-3">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                required
                placeholder="Enter category description"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black resize-none"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Upload image <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="md:col-span-3">
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 transition"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="h-full w-full object-cover rounded-lg" />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center">
                    <LuCloudUpload className="w-10 h-10 text-blue-500 mb-2" />
                    <p className="text-gray-500">
                      Drop your image here or <span className="text-blue-600 font-medium">click to browse</span>
                    </p>
                  </div>
                )}
                <input id="image-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>

              {/* ✅ Show uploaded photo data */}
              {photo && (
                <div className="mt-3 text-sm text-gray-600">
                  <p>
                    <strong>Upload response (preview):</strong>
                  </p>
                  <pre className="bg-gray-100 p-2 rounded text-xs overflow-auto max-h-40">
                    {JSON.stringify(photo, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-2.5 rounded-lg font-medium shadow transition cursor-pointer ${
                isSubmitting ? "bg-blue-400 text-white cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white"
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
