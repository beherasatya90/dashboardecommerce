// 'use client';

// import { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { FiArrowLeft, FiUpload } from 'react-icons/fi';

// export default function AddCategoryPage() {
//   const router = useRouter();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     image: '',
//   });

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log('New Category:', formData);
//     router.push('/categories'); // redirect back to list
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
//         <button
//           onClick={() => router.back()}
//           className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4 cursor-pointer"
//         >
//           <FiArrowLeft className="mr-2 h-4 w-4" /> Back
//         </button>

//         <h1 className="text-2xl font-bold text-gray-900 mb-6">
//           Add New Category
//         </h1>

//         <form onSubmit={handleSubmit} className="space-y-5 text-blue-600">
//           {/* Name */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Category Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               placeholder="Enter category name"
//               className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Description
//             </label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               required
//               placeholder="Write a short description..."
//               rows={3}
//               className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
//             />
//           </div>

//           {/* Image URL */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Image URL
//             </label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="text"
//                 name="image"
//                 value={formData.image}
//                 onChange={handleChange}
//                 placeholder="Paste image URL"
//                 className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-blue-500 focus:border-blue-500"
//               />
//               <FiUpload className="text-gray-400 h-5 w-5" />
//             </div>
//           </div>

//           {/* Preview */}
//           {formData.image && (
//             <div className="mt-4">
//               <p className="text-sm text-gray-600 mb-2">Preview:</p>
//               <img
//                 src={formData.image}
//                 alt="Preview"
//                 className="w-32 h-32 object-cover rounded-lg border"
//               />
//             </div>
//           )}

//           {/* Submit Button */}
//           <div className="flex justify-end">
//             <button
//               type="submit"
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm text-sm font-medium transition cursor-pointer"
//             >
//               Save Category
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LuCloudUpload } from "react-icons/lu";

export default function AddCategoryPage() {
  const [categoryName, setCategoryName] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Category Added:", { categoryName, imagePreview });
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
                placeholder="Category name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:outline-none text-black"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="grid md:grid-cols-4 items-start gap-4">
            <label className="font-medium text-gray-700 md:col-span-1 flex items-center">
              Upload images <span className="text-red-500 ml-1">*</span>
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
                      Drop your images here or select{" "}
                      <span className="text-blue-600 font-medium">click to browse</span>
                    </p>
                  </div>
                )}
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium shadow transition cursor-pointer"
            >
              Save Category
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
