// "use client";

// import { useState, useEffect } from "react";
// import { FiPlus, FiSearch, FiFilter, FiEdit, FiTrash2, FiEye } from "react-icons/fi";
// import Link from "next/link";
// import { getProducts, deleteProduct, updateProduct, getCategories, CLOUDFRONT_URL } from "@/api";

// type Product = {
//   _id: string;
//   name: string;
//   categoryId: string;
//   price: number;
//   originalPrice?: number;
//   discountPercentage?: number;
//   rating?: number;
//   reviewCount?: number;
//   label?: string;
//   imageUrl: string;
//   brand?: string;
//   size?: string[];
//   colors?: string[];
//   tag?: "popular" | "featured";
//   createdAt?: string;
// };

// type Category = {
//   _id: string;
//   name: string;
// };

// export default function ProductsPage() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [loading, setLoading] = useState(true);
//   const [loadingId, setLoadingId] = useState<string | null>(null);
//   const [isEditing, setIsEditing] = useState(false);
//   const [editproduct, setEditproduct] = useState<Product | null>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const [productsRes, categoriesRes] = await Promise.all([
//           getProducts(),
//           getCategories(),
//         ]);

//         if (productsRes?.data) {
//           setProducts(productsRes.data);
//         }
//         if (categoriesRes?.data) {
//           setCategories(categoriesRes.data);
//         }
//       } catch (error) {
//         console.error("Error fetching data:", error);
//         alert("Failed to fetch products. Please check your connection.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure you want to delete this product?")) return;
//     setLoadingId(id);

//     try {
//       await deleteProduct(id);
//       setProducts((prev) => prev.filter((p) => p._id !== id));
//       alert("Product deleted successfully ✅");
//     } catch (error) {
//       console.error("Error deleting product:", error);
//       alert("Failed to delete product ❌");
//     } finally {
//       setLoadingId(null);
//     }
//   };

//   const getCategoryName = (categoryId: string) => {
//     const category = categories.find((cat) => cat._id === categoryId);
//     return category?.name || "Unknown";
//   };

//   const openEditModal = (product: Product) => {
//     setEditproduct({ ...product });
//     setIsEditing(true);
//     //alert(`Edit functionality for "${product.name}" not implemented yet.`);
//   };

//   const filteredProducts = products.filter((product) => {
//     const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory =
//       selectedCategory === "all" || product.categoryId === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const formatDate = (date?: string) => {
//     if (!date) return "—";
//     return new Date(date).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <div className="text-gray-500 text-lg">Loading products...</div>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Page header */}
//       <div className="mb-8">
//         <div className="flex justify-between items-center">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Products</h1>
//             <p className="mt-1 text-sm text-gray-600">
//               Manage your product inventory and listings.
//             </p>
//           </div>
//           <Link href="/products/addproduct">
//             <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer">
//               <FiPlus className="mr-2 h-4 w-4" />
//               Add Product
//             </button>
//           </Link>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="mb-6 bg-white shadow rounded-lg p-4">
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="flex-1">
//             <div className="relative">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <FiSearch className="h-5 w-5 text-gray-400" />
//               </div>
//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//               />
//             </div>
//           </div>
//           <div className="flex gap-2">
//             <select
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//               className="block w-full pl-3 pr-10 py-2 text-base text-gray-600 border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
//             >
//               <option value="all">All Categories</option>
//               {categories.map((category) => (
//                 <option key={category._id} value={category._id}>
//                   {category.name}
//                 </option>
//               ))}
//             </select>
//             <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//               <FiFilter className="h-4 w-4" />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Products table */}
//       <div className="bg-white shadow overflow-hidden sm:rounded-md">
//         <div className="px-4 py-5 sm:px-6">
//           <h3 className="text-lg leading-6 font-medium text-gray-900">
//             Products ({filteredProducts.length})
//           </h3>
//         </div>
//         {filteredProducts.length === 0 ? (
//           <div className="px-4 py-5 text-center text-gray-500">
//             {products.length === 0 ? "No products found" : "No products match your search"}
//           </div>
//         ) : (
//           <ul className="divide-y divide-gray-200">
//             {filteredProducts.map((product) => (
//               <li key={product._id}>
//                 <div className="px-4 py-4 sm:px-6">
//                   <div className="flex items-center justify-between">
//                     <div className="flex items-center">
//                       <div className="flex-shrink-0 h-12 w-12">
//                         <img
//                           src={`${CLOUDFRONT_URL}/${product.imageUrl}`}
//                           alt={product.name}
//                           className="h-12 w-12 rounded-lg object-cover"
//                         />
//                       </div>
//                       <div className="ml-4">
//                         <div className="flex items-center">
//                           <p className="text-sm font-medium text-gray-900">
//                             {product.name}
//                           </p>
//                           {product.tag && (
//                             <span
//                               className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                 product.tag === "popular"
//                                   ? "bg-purple-100 text-purple-800"
//                                   : "bg-blue-100 text-blue-800"
//                               }`}
//                             >
//                               {product.tag}
//                             </span>
//                           )}
//                         </div>
//                         <div className="flex items-center text-sm text-gray-500">
//                           <span>{getCategoryName(product.categoryId)}</span>
//                           {product.brand && (
//                             <>
//                               <span className="mx-2">•</span>
//                               <span>{product.brand}</span>
//                             </>
//                           )}
//                           {product.rating && (
//                             <>
//                               <span className="mx-2">•</span>
//                               <span>⭐ {product.rating}</span>
//                             </>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                     <div className="flex items-center space-x-4">
//                       <div className="text-right">
//                         <p className="text-sm font-medium text-gray-900">
//                           ${product.price.toFixed(2)}
//                         </p>
//                         {product.originalPrice && product.originalPrice > product.price && (
//                           <p className="text-xs text-gray-400 line-through">
//                             ${product.originalPrice.toFixed(2)}
//                           </p>
//                         )}
//                         <p className="text-sm text-gray-500">
//                           {formatDate(product.createdAt)}
//                         </p>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button className="text-gray-400 hover:text-gray-500">
//                           <FiEye className="h-4 w-4" />
//                         </button>
//                         <button onClick={() => openEditModal(product)}
//                           className="text-gray-400 hover:text-gray-500">
//                           <FiEdit className="h-4 w-4" />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(product._id)}
//                           disabled={loadingId === product._id}
//                           className="text-red-400 hover:text-red-500 disabled:opacity-50"
//                         >
//                           {loadingId === product._id ? "..." : <FiTrash2 className="h-4 w-4" />}
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiEdit,
  FiTrash2,
  FiEye,
} from "react-icons/fi";
import Link from "next/link";
import {
  getProducts,
  deleteProduct,
  updateProduct,
  getCategories,
   getProductById,
  CLOUDFRONT_URL,
} from "@/api";

type Product = {
  _id: string;
  name: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating?: number;
  reviewCount?: number;
  label?: string;
  imageUrl: string;
  brand?: string;
  size?: string[];
  colors?: string[];
  tag?: "popular" | "featured";
  createdAt?: string;
};

type Category = {
  _id: string;
  name: string;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [isViewing, setIsViewing] = useState(false);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);


  // Fetch products + categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsRes, categoriesRes] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        if (productsRes?.data) setProducts(productsRes.data);
        if (categoriesRes?.data) setCategories(categoriesRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to fetch products. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Delete Product
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setLoadingId(id);
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      alert("Product deleted successfully ✅");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product ❌");
    } finally {
      setLoadingId(null);
    }
  };

  // Get Category Name
  const getCategoryName = (categoryId: string) => {
    const category = categories.find((cat) => cat._id === categoryId);
    return category?.name || "Unknown";
  };

  // Open Edit Modal
  const openEditModal = (product: Product) => {
    setEditProduct({ ...product });
    setIsEditing(true);
  };

  // Handle Update
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProduct) return;

    try {
      const payload = {
        name: editProduct.name,
        price: editProduct.price,
        originalPrice: editProduct.originalPrice,
        categoryId: editProduct.categoryId,
        brand: editProduct.brand,
        discountPercentage: editProduct.discountPercentage,
        tag: editProduct.tag,
      };

      const response = await updateProduct(editProduct._id, payload);
      if (response) {
        alert("✅ Product updated successfully");
        setProducts((prev) =>
          prev.map((p) => (p._id === editProduct._id ? editProduct : p))
        );
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("❌ Failed to update product");
    }
  };
    
  const handleViewProduct = async (id: string) => {
  setLoadingId(id);
  try {
    const res = await getProductById(id);
    if (res?.data) {
      setViewProduct(res.data);
      setIsViewing(true);
    }
  } catch (error) {
    console.error("Error fetching product:", error);
    alert("❌ Failed to fetch product details");
  } finally {
    setLoadingId(null);
  }
};

  
  // Filtered Products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-gray-500 text-lg">Loading products...</div>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage your product inventory and listings.
            </p>
          </div>
          <Link href="/products/addproduct">
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
              <FiPlus className="mr-2 h-4 w-4" /> Add Product
            </button>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 bg-white shadow rounded-lg p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-3 pr-10 py-2 border border-gray-300 rounded-md text-gray-700 focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <button className="flex items-center px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
              <FiFilter />
            </button>
          </div>
        </div>
      </div>

      {/* View Product Modal */}
{isViewing && viewProduct && (
  <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg relative">
      <h3 className="text-xl font-semibold mb-4 text-gray-900">
        👁️ Product Details
      </h3>

      <img
        src={`${CLOUDFRONT_URL}/${viewProduct.imageUrl}`}
        alt={viewProduct.name}
        className="w-full h-48 object-cover rounded-lg border mb-4"
      />

      <div className="space-y-1">
        <p><strong>Name:</strong> {viewProduct.name}</p>
        <p><strong>Category:</strong> {getCategoryName(viewProduct.categoryId)}</p>
        <p><strong>Price:</strong> ${viewProduct.price}</p>
        {viewProduct.originalPrice && (
          <p><strong>Original Price:</strong> ${viewProduct.originalPrice}</p>
        )}
        {viewProduct.discountPercentage && (
          <p><strong>Discount:</strong> {viewProduct.discountPercentage}%</p>
        )}
        {viewProduct.brand && (
          <p><strong>Brand:</strong> {viewProduct.brand}</p>
        )}
        {viewProduct.tag && (
          <p><strong>Tag:</strong> {viewProduct.tag}</p>
        )}
        <p><strong>Created At:</strong> {formatDate(viewProduct.createdAt)}</p>
      </div>

      <button
        onClick={() => setIsViewing(false)}
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
      >
        ✖
      </button>
    </div>
  </div>
)}


      {/* Product List */}
      <div className="bg-white shadow rounded-md overflow-hidden">
        <div className="px-4 py-5 border-b">
          <h3 className="text-lg font-semibold text-gray-800">
            Products ({filteredProducts.length})
          </h3>
        </div>
        {filteredProducts.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            No products found.
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {filteredProducts.map((product) => (
              <li key={product._id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={`${CLOUDFRONT_URL}/${product.imageUrl}`}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover border"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">
                      {getCategoryName(product.categoryId)} • ${product.price}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* <button 
                    className="text-gray-400 hover:text-gray-600">
                    <FiEye />
                  </button> */}
                  <button
                       onClick={() => handleViewProduct(product._id)}
                         className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
                        disabled={loadingId === product._id}
                  >
                  {loadingId === product._id ? "..." : <FiEye />}
                  </button>

                  <button
                    onClick={() => openEditModal(product)}
                    className="text-yellow-500 hover:text-yellow-700"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    disabled={loadingId === product._id}
                    className="text-red-500 hover:text-red-700 disabled:opacity-50"
                  >
                    {loadingId === product._id ? "..." : <FiTrash2 />}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Edit Product Modal */}
      {isEditing && editProduct && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">✏️ Edit Product</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={editProduct.name}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, name: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Price</label>
                  <input
                    type="number"
                    value={editProduct.price}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        price: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">
                    Original Price
                  </label>
                  <input
                    type="number"
                    value={editProduct.originalPrice || ""}
                    onChange={(e) =>
                      setEditProduct({
                        ...editProduct,
                        originalPrice: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Category
                </label>
                <select
                  value={editProduct.categoryId}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      categoryId: e.target.value,
                    })
                  }
                  className="w-full border rounded-md px-3 py-2"
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Brand</label>
                <input
                  type="text"
                  value={editProduct.brand || ""}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, brand: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  value={editProduct.discountPercentage || ""}
                  onChange={(e) =>
                    setEditProduct({
                      ...editProduct,
                      discountPercentage: Number(e.target.value),
                    })
                  }
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
