"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { LuCloudUpload } from "react-icons/lu";
import { createBanner, uploadBannerImage } from "@/api";

export default function AddBannerPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    bannerLink: "",
    textLink: "",
    textPosition: "",
    isActive: true,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractImageKey = (response: any): string | null => {
    // Backend returns: { message: '...', data: { fieldname: '...', originalname: '...', key: '...' } }
    if (response?.data?.key) return response.data.key;
    if (response?.data?.imageKey) return response.data.imageKey;
    if (response?.key) return response.key;
    if (response?.imageKey) return response.imageKey;
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      let imageKey = "";

      // Upload image first if file is selected
      if (imageFile) {
        try {
          const uploadResponse = await uploadBannerImage(imageFile);
          const key = extractImageKey(uploadResponse);
          if (key) {
            imageKey = key;
          } else {
            setMessage({
              type: "error",
              text: "Failed to get image URL from upload response",
            });
            setLoading(false);
            return;
          }
        } catch (error: any) {
          console.error("Image upload error:", error);
          setMessage({
            type: "error",
            text: error.response?.data?.message || "Failed to upload image",
          });
          setLoading(false);
          return;
        }
      }

      // Create banner with image key
      const bannerData = {
        title: formData.title,
        imageUrl: imageKey,
        bannerLink: formData.bannerLink || undefined,
        text: formData.text || undefined,
        textLink: formData.textLink || undefined,
        textPosition: formData.textPosition || undefined,
        isActive: formData.isActive,
      };

      const response = await createBanner(bannerData);
      
      if (response) {
        setMessage({
          type: "success",
          text: "Banner created successfully! ✅",
        });
        setTimeout(() => {
          router.push("/banner/listbanner");
        }, 1500);
      }
    } catch (error: any) {
      console.error("Error creating banner:", error);
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Failed to create banner. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6 sm:p-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-500 hover:text-gray-700 mb-4 text-sm font-medium"
        >
          <FiArrowLeft className="mr-2" /> Back
        </button>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
          🖼️ Add New Banner
        </h2>

        {/* Message */}
        {message && (
          <div
            className={`mb-4 p-3 rounded-lg ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Banner Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Banner Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter banner title"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>

          {/* Text */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Text
            </label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleChange}
              placeholder="Enter banner text..."
              rows={3}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 resize-none text-black"
            />
          </div>

          {/* Banner Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Banner Link URL
            </label>
            <input
              type="url"
              name="bannerLink"
              value={formData.bannerLink}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>

          {/* Text Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Text Link URL
            </label>
            <input
              type="url"
              name="textLink"
              value={formData.textLink}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>

          {/* Text Position */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Text Position
            </label>
            <select
              name="textPosition"
              value={formData.textPosition}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500 text-black"
            >
              <option value="">Select Position</option>
              <option value="top-left">Top Left</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
              <option value="center-left">Center Left</option>
              <option value="center">Center</option>
              <option value="center-right">Center Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
            </select>
          </div>

          {/* Is Active */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={(e) => setFormData((prev) => ({ ...prev, isActive: e.target.checked }))}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              Active Banner
            </label>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload Image <span className="text-red-500">*</span>
            </label>

            <div
              className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 transition cursor-pointer ${
                imagePreview
                  ? "border-blue-400 bg-blue-50"
                  : "border-gray-300 hover:border-blue-400 hover:bg-blue-50"
              }`}
            >
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-48 h-48 object-cover rounded-lg mb-3 shadow"
                  />
                  <label className="text-blue-600 cursor-pointer hover:underline">
                    Change Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </>
              ) : (
                <label className="flex flex-col items-center cursor-pointer">
                  <LuCloudUpload className="text-blue-500 text-3xl mb-2" />
                  <span className="text-gray-500 text-sm">
                    Drop your image here or{" "}
                    <span className="text-blue-600 underline">click to browse</span>
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    required
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition duration-200 cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? "Saving..." : "Save Banner"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
