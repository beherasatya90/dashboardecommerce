"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LuCloudUpload } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { createProduct, uploadProductImage, getCategories, CLOUDFRONT_URL } from "@/api";

type Category = {
  _id: string;
  name: string;
};

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [product, setProduct] = useState({
    name: "",
    categoryId: "",
    price: "",
    originalPrice: "",
    discountPercentage: "",
    rating: "",
    reviewCount: "",
    label: "",
    brand: "",
    tag: "" as "popular" | "featured" | "",
  });
  const [size, setSize] = useState<string[]>([""]);
  const [colors, setColors] = useState<string[]>([""]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();
        if (response?.data) {
          setCategories(response.data);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (
    field: "size" | "colors",
    index: number,
    value: string
  ) => {
    if (field === "size") {
      const newSize = [...size];
      newSize[index] = value;
      setSize(newSize);
    } else {
      const newColors = [...colors];
      newColors[index] = value;
      setColors(newColors);
    }
  };

  const addField = (field: "size" | "colors") => {
    if (field === "size") {
      setSize([...size, ""]);
    } else {
      setColors([...colors, ""]);
    }
  };

  const removeField = (field: "size" | "colors", index: number) => {
    if (field === "size") {
      setSize(size.filter((_, i) => i !== index));
    } else {
      setColors(colors.filter((_, i) => i !== index));
    }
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
    if (response?.data?.key) return response.data.key;
    if (response?.data?.imageKey) return response.data.imageKey;
    if (response?.key) return response.key;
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
          const uploadResponse = await uploadProductImage(imageFile);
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
      } else {
        setMessage({
          type: "error",
          text: "Please upload a product image",
        });
        setLoading(false);
        return;
      }

      // Create product with image key
      const productData = {
        name: product.name,
        categoryId: product.categoryId,
        price: parseFloat(product.price),
        imageUrl: imageKey,
        originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : undefined,
        discountPercentage: product.discountPercentage
          ? parseFloat(product.discountPercentage)
          : undefined,
        rating: product.rating ? parseFloat(product.rating) : undefined,
        reviewCount: product.reviewCount ? parseInt(product.reviewCount) : undefined,
        label: product.label || undefined,
        brand: product.brand || undefined,
        size: size.filter((s) => s.trim() !== "") || undefined,
        colors: colors.filter((c) => c.trim() !== "") || undefined,
        tag: (product.tag || undefined) as "popular" | "featured" | undefined,
      };

      const response = await createProduct(productData);

      if (response) {
        setMessage({
          type: "success",
          text: "Product created successfully! ✅",
        });
        setTimeout(() => {
          router.push("/products/allproduct");
        }, 1500);
      }
    } catch (error: any) {
      console.error("Error creating product:", error);
      setMessage({
        type: "error",
        text: error.response?.data?.message || "Failed to create product. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-4xl"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          🛍️ Add New Product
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

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name <span className="text-red-500">*</span>
            </label>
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="categoryId"
              value={product.categoryId}
              onChange={handleChange}
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 bg-white text-gray-700"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price ($) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 199.99"
            />
          </div>

          {/* Original Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Original Price ($)
            </label>
            <input
              type="number"
              name="originalPrice"
              value={product.originalPrice}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 249.99"
            />
          </div>

          {/* Discount Percentage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discount (%)
            </label>
            <input
              type="number"
              name="discountPercentage"
              value={product.discountPercentage}
              onChange={handleChange}
              min="0"
              max="100"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 10"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rating
            </label>
            <input
              type="number"
              name="rating"
              value={product.rating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 4.5"
            />
          </div>

          {/* Review Count */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Review Count
            </label>
            <input
              type="number"
              name="reviewCount"
              value={product.reviewCount}
              onChange={handleChange}
              min="0"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., 120"
            />
          </div>

          {/* Label */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Label
            </label>
            <input
              name="label"
              value={product.label}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., Bestseller"
            />
          </div>

          {/* Brand */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand
            </label>
            <input
              name="brand"
              value={product.brand}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
              placeholder="e.g., Nike"
            />
          </div>

          {/* Tag */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tag
            </label>
            <select
              name="tag"
              value={product.tag}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 bg-white text-gray-700"
            >
              <option value="">None</option>
              <option value="popular">Popular</option>
              <option value="featured">Featured</option>
            </select>
          </div>

          {/* Image Upload */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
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

          {/* Sizes */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sizes
            </label>
            {size.map((s, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  value={s}
                  onChange={(e) => handleArrayChange("size", i, e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
                  placeholder={`Size ${i + 1}`}
                />
                {size.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeField("size", i)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addField("size")}
              className="text-sm text-blue-600 hover:underline"
            >
              + Add Size
            </button>
          </div>

          {/* Colors */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Colors
            </label>
            {colors.map((c, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  value={c}
                  onChange={(e) => handleArrayChange("colors", i, e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 text-gray-700"
                  placeholder={`Color ${i + 1}`}
                />
                {colors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeField("colors", i)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded-xl hover:bg-red-200"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addField("colors")}
              className="text-sm text-blue-600 hover:underline"
            >
              + Add Color
            </button>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2.5 rounded-xl font-semibold shadow-md transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Add Product"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
