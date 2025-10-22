"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowLeft } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { LuCloudUpload } from "react-icons/lu";

export default function AddContactUsBanner() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle image upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setImage(imgUrl);
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      image,
      title,
    };

    console.log("Contact Us Banner Payload:", payload);

    setTimeout(() => {
      alert("Contact Us Banner Added ✅");
      setTitle("");
      setImage(null);
      setIsSubmitting(false);
      router.push("/contactus");
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 sm:p-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-500 hover:text-gray-700 mb-4 text-sm font-medium"
        >
          <FiArrowLeft className="mr-2" /> Back
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            📞 Add Contact Us Banner
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Upload an image and title for your Contact Us section.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter banner title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2 text-sm">
              Banner Image <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Upload Box */}
              <div
                className={`w-full sm:w-2/3 flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 transition cursor-pointer ${
                  image
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-300 hover:border-blue-400 hover:bg-blue-50"
                }`}
              >
                {image ? (
                  <>
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden border shadow-sm mb-3">
                      <Image
                        src={image}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <label className="text-blue-600 text-sm cursor-pointer hover:underline">
                      Change Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </label>
                  </>
                ) : (
                  <label className="flex flex-col items-center cursor-pointer">
                    <LuCloudUpload className="text-blue-500 text-3xl mb-2" />
                    <span className="text-gray-500 text-xs sm:text-sm">
                      Drop image here or{" "}
                      <span className="text-blue-600 underline">
                        click to browse
                      </span>
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-medium text-sm transition ${
                isSubmitting
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Save Banner"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
