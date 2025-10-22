// "use client";

// import { useState } from "react";
// import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";

// type Category = {
//   id: number;
//   image: string;
//   name: string;
//   quantity: number;
//   sale: number;
//   date: string;
// };

// export default function CategoryTable() {
//   const [categories, setCategories] = useState<Category[]>([
//     {
//       id: 1,
//       image: "/electronics.png",
//       name: "Electronics",
//       quantity: 120,
//       sale: 4500,
//       date: "2025-10-10",
//     },
//     {
//       id: 2,
//       image: "/clothes.jpg",
//       name: "Clothes",
//       quantity: 300,
//       sale: 7200,
//       date: "2025-10-12",
//     },
//     {
//       id: 3,
//       image: "/home.jpg",
//       name: "Home & Kitchen",
//       quantity: 150,
//       sale: 5800,
//       date: "2025-10-13",
//     },
//   ]);

//   const handleDelete = (id: number) => {
//     setCategories(categories.filter((cat) => cat.id !== id));
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
//       <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-6">
//         {/* Header */}
//         <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
//           🗂️ Category List
//         </h2>

//         {/* Responsive Table */}
//         <div className="hidden md:block overflow-x-auto">
//           <table className="min-w-full border border-gray-200 rounded-lg text-sm md:text-base">
//             <thead className="bg-blue-600 text-white uppercase">
//               <tr>
//                 <th className="py-3 px-4 text-left">Category Image</th>
//                 <th className="py-3 px-4 text-left">Category Name</th>
//                 <th className="py-3 px-4 text-center">Quantity</th>
//                 <th className="py-3 px-4 text-center">Sale ($)</th>
//                 <th className="py-3 px-4 text-center">Date</th>
//                 <th className="py-3 px-4 text-center">Action</th>
//               </tr>
//             </thead>

//             <tbody className="text-gray-700">
//               {categories.map((cat) => (
//                 <tr
//                   key={cat.id}
//                   className="border-t hover:bg-gray-50 transition"
//                 >
//                   <td className="py-3 px-4">
//                     <img
//                       src={cat.image}
//                       alt={cat.name}
//                       className="w-12 h-12 rounded-lg object-cover border"
//                     />
//                   </td>
//                   <td className="py-3 px-4 font-medium">{cat.name}</td>
//                   <td className="py-3 px-4 text-center">{cat.quantity}</td>
//                   <td className="py-3 px-4 text-center text-green-600 font-semibold">
//                     ${cat.sale.toLocaleString()}
//                   </td>
//                   <td className="py-3 px-4 text-center">{cat.date}</td>
//                   <td className="py-3 px-4 text-center">
//                     <div className="flex justify-center space-x-3">
//                       <button
//                         className="text-blue-600 hover:text-blue-800 transition"
//                         title="View"
//                       >
//                         <FiEye size={18} />
//                       </button>
//                       <button
//                         className="text-yellow-500 hover:text-yellow-700 transition"
//                         title="Edit"
//                       >
//                         <FiEdit size={18} />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(cat.id)}
//                         className="text-red-600 hover:text-red-800 transition"
//                         title="Delete"
//                       >
//                         <FiTrash2 size={18} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}

//               {categories.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="text-center py-6 text-gray-500 italic"
//                   >
//                     No categories found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Mobile Card View */}
//         <div className="md:hidden space-y-4">
//           {categories.map((cat) => (
//             <div
//               key={cat.id}
//               className="bg-gray-100 rounded-xl p-4 shadow-sm flex items-center justify-between"
//             >
//               <div className="flex items-center space-x-3">
//                 <img
//                   src={cat.image}
//                   alt={cat.name}
//                   className="w-14 h-14 object-cover rounded-lg border"
//                 />
//                 <div>
//                   <h3 className="font-semibold text-gray-800 text-sm">
//                     {cat.name}
//                   </h3>
//                   <p className="text-xs text-gray-500">
//                     Qty: {cat.quantity} • ${cat.sale}
//                   </p>
//                   <p className="text-xs text-gray-400">{cat.date}</p>
//                 </div>
//               </div>

//               <div className="flex flex-col space-y-2">
//                 <FiEye
//                   className="text-blue-600 cursor-pointer"
//                   title="View"
//                 />
//                 <FiEdit
//                   className="text-yellow-500 cursor-pointer"
//                   title="Edit"
//                 />
//                 <FiTrash2
//                   onClick={() => handleDelete(cat.id)}
//                   className="text-red-600 cursor-pointer"
//                   title="Delete"
//                 />
//               </div>
//             </div>
//           ))}

//           {categories.length === 0 && (
//             <p className="text-center text-gray-500 italic">
//               No categories found.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import { useState } from "react";
import { FiEdit, FiTrash2, FiEye, FiPlus, FiSearch, FiFilter } from "react-icons/fi";
import Link from "next/link";

type Category = {
  id: number;
  image: string;
  name: string;
  quantity: number;
  sale: number;
  date: string;
};

export default function CategoryListPage() {
  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      image: "/electronics.png",
      name: "Electronics",
      quantity: 120,
      sale: 4500,
      date: "2025-10-10",
    },
    {
      id: 2,
      image: "/clothes.jpg",
      name: "Clothes",
      quantity: 300,
      sale: 7200,
      date: "2025-10-12",
    },
    {
      id: 3,
      image: "/home.jpg",
      name: "Home & Kitchen",
      quantity: 150,
      sale: 5800,
      date: "2025-10-13",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  const handleDelete = (id: number) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterType === "All" || cat.name === filterType)
  );

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 flex justify-center">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-lg p-6 md:p-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Categories</h2>
            <p className="text-gray-500 text-sm">
              Manage and track your product categories.
            </p>
          </div>
          <Link
            href="/category/addcategory"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Category
          </Link>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
            />
          </div>

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothes">Clothes</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
          </select>

          <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
            <FiFilter className="text-gray-600" />
          </button>
        </div>

        {/* Table for large screens */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg text-sm md:text-base">
            <thead className="bg-blue-600 text-white uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Category Image</th>
                <th className="py-3 px-4 text-left">Category Name</th>
                <th className="py-3 px-4 text-center">Quantity</th>
                <th className="py-3 px-4 text-center">Sale ($)</th>
                <th className="py-3 px-4 text-center">Date</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody className="text-gray-700 divide-y divide-gray-200">
              {filteredCategories.map((cat) => (
                <tr
                  key={cat.id}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="py-3 px-4">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium">{cat.name}</td>
                  <td className="py-3 px-4 text-center">{cat.quantity}</td>
                  <td className="py-3 px-4 text-center text-green-600 font-semibold">
                    ${cat.sale.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center">{cat.date}</td>
                  <td className="py-3 px-4 text-center space-x-3">
                    <button className="text-blue-600 hover:text-blue-800 transition">
                      <FiEye size={18} />
                    </button>
                    <button className="text-yellow-500 hover:text-yellow-700 transition">
                      <FiEdit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCategories.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card layout for mobile */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:hidden">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col h-full"
            >
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-16 h-16 object-cover rounded-lg border"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">{cat.name}</h3>
                  <p className="text-sm text-gray-500">
                    Qty: {cat.quantity} • ${cat.sale}
                  </p>
                  <p className="text-xs text-gray-400">{cat.date}</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-auto">
                <FiEye className="text-blue-600 cursor-pointer" />
                <FiEdit className="text-yellow-500 cursor-pointer" />
                <FiTrash2
                  onClick={() => handleDelete(cat.id)}
                  className="text-red-600 cursor-pointer"
                />
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <p className="text-center text-gray-500 italic col-span-full">
              No categories found.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
