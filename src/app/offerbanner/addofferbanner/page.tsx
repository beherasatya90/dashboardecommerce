
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { LuCloudUpload } from "react-icons/lu";
import {
  createBanner,
  uploadOfferBannerImage,
  type OfferBannerPayload,
} from "@/api/offerbanner";

export default function AddBannerPage() {
  const router = useRouter();

  // ✅ Updated form fields to match your DTO
  const [formData, setFormData] = useState({
    textOnBanner: "",
    description: "",
    textLink: "",
    buttonText: "",
    buttonLink: "",
    size: "",
    sequence: 0,
    isActive: true,
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // ✅ Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "sequence" ? Number(value) : value,
    }));
  };

  // ✅ Handle image selection
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // ✅ Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      if (!imageFile) {
        setMessage({
          type: "error",
          text: "Please upload a banner image before saving.",
        });
        setLoading(false);
        return;
      }

      const { key: imageKey } = await uploadOfferBannerImage(imageFile);

      const payload: OfferBannerPayload = {
        title: formData.textOnBanner || undefined,
        text: formData.description || undefined,
        bannerLink: formData.buttonLink || formData.textLink || undefined,
        textLink: formData.textLink || undefined,
        buttonText: formData.buttonText || undefined,
        buttonLink: formData.buttonLink || undefined,
        size: formData.size || undefined,
        sequence: formData.sequence ?? undefined,
        isActive: formData.isActive,
        imageUrl: imageKey,
      };

      const response = await createBanner(payload);

      if (response) {
        setMessage({ type: "success", text: "Banner created successfully! ✅" });
        setFormData({
          textOnBanner: "",
          description: "",
          textLink: "",
          buttonText: "",
          buttonLink: "",
          size: "",
          sequence: 0,
          isActive: true,
        });
        setImageFile(null);
        setImagePreview("");
        setTimeout(() => router.push("/offerbanner/listofferbanner"), 1000);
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
        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-500 hover:text-gray-700 mb-4 text-sm font-medium"
        >
          <FiArrowLeft className="mr-2" /> Back
        </button>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 text-center">
          🖼️ Add New Offer Banner
        </h2>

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

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Text on Banner */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Text on Banner
            </label>
            <input
              type="text"
              name="textOnBanner"
              value={formData.textOnBanner}
              onChange={handleChange}
              placeholder="Enter text displayed on banner"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Enter description..."
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 resize-none text-black"
            />
          </div>

          {/* Text Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Text Link</label>
            <input
              type="url"
              name="textLink"
              value={formData.textLink}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Button Text */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Button Text</label>
            <input
              type="text"
              name="buttonText"
              value={formData.buttonText}
              onChange={handleChange}
              placeholder="Enter button text"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Button Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Button Link</label>
            <input
              type="url"
              name="buttonLink"
              value={formData.buttonLink}
              onChange={handleChange}
              placeholder="https://example.com"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Banner Size</label>
            <select
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            >
              <option value="">Select size</option>
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>

          {/* Sequence */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Sequence</label>
            <input
              type="number"
              name="sequence"
              value={formData.sequence}
              onChange={handleChange}
              placeholder="Enter sequence number"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 text-black"
            />
          </div>

          {/* Active */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, isActive: e.target.checked }))
                }
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              Active Banner
            </label>
          </div>

          {/* Upload Image */}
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
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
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

          {/* Submit */}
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
