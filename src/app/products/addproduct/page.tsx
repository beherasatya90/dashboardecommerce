// import React from 'react'

// function page() {
//   return (
//     <div>Add products</div>
//   )
// }

// export default page



"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function AddProductPage() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    originalPrice: "",
    discountPercentage: "",
    label: "",
    imageUrl: "",
    brand: "",
    size: [""],
    colors: [""],
    tag: ["popular"],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (
    field: "size" | "colors",
    index: number,
    value: string
  ) => {
    const newArray = [...product[field]];
    newArray[index] = value;
    setProduct({ ...product, [field]: newArray });
  };

  const addField = (field: "size" | "colors") => {
    setProduct({ ...product, [field]: [...product[field], ""] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Product Added:", product);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🛍️ Add New Product
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-blue-600">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input
              name="name"
              value={product.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="Enter product name"
            />
          </div>

          {/* Category */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              name="category"
              value={product.category}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Electronics"
            />
          </div> */}

          <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Category
  </label>
  <select
    name="category"
    value={product.category}
    onChange={handleChange}
    required
    className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 bg-white text-gray-700"
  >
    <option value="">Select Category</option>
    <option value="Electronics">Electronics</option>
    <option value="Clothes">Clothes</option>
    <option value="Fashion">Fashion</option>
    <option value="Home & Kitchen">Home & Kitchen</option>
  </select>
</div>


          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 199"
            />
          </div>

          {/* Original Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Original Price ($)</label>
            <input
              type="number"
              name="originalPrice"
              value={product.originalPrice}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 249"
            />
          </div>

          {/* Discount Percentage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%)</label>
            <input
              type="number"
              name="discountPercentage"
              value={product.discountPercentage}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 10"
            />
          </div>

          {/* Label */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
            <input
              name="label"
              value={product.label}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., Bestseller"
            />
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              name="imageUrl"
              value={product.imageUrl}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
            <input
              name="brand"
              value={product.brand}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., Nike"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
            <input
              name="tag"
              value={product.tag.join(", ")}
              onChange={(e) =>
                setProduct({ ...product, tag: e.target.value.split(",").map((t) => t.trim()) })
              }
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., popular, trending"
            />
          </div>

          {/* Sizes */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Sizes</label>
            {product.size.map((s, i) => (
              <input
                key={i}
                value={s}
                onChange={(e) => handleArrayChange("size", i, e.target.value)}
                className="w-full mb-2 border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
                placeholder={`Size ${i + 1}`}
              />
            ))}
            <button
              type="button"
              onClick={() => addField("size")}
              className="text-sm text-blue-600 hover:underline text-gray-700"
            >
              + Add Size
            </button>
          </div>

          {/* Colors */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Colors</label>
            {product.colors.map((c, i) => (
              <input
                key={i}
                value={c}
                onChange={(e) => handleArrayChange("colors", i, e.target.value)}
                className="w-full mb-2 border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
                placeholder={`Color ${i + 1}`}
              />
            ))}
            <button
              type="button"
              onClick={() => addField("colors")}
              className="text-sm text-blue-600 hover:underline text-gray-700"
            >
              + Add Color
            </button>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-semibold shadow-md transition-all cursor-pointer"
            >
              Add Product
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
