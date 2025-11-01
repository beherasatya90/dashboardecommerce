// "use client";

// import { useState } from "react";
// import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";

// type Banner = {
//   id: number;
//   image: string;
//   title: string;
//   description: string;
//   date: string;
// };

// export default function BannerListPage() {
//   const [banners, setBanners] = useState<Banner[]>([
//     {
//       id: 1,
//       image: "/banner1.jpg",
//       title: "Big Summer Sale",
//       description: "Get up to 50% off on electronics and more.",
//       date: "2025-10-10",
//     },
//     {
//       id: 2,
//       image: "/banner2.jpg",
//       title: "Winter Collection",
//       description: "Stay warm with our latest fashion lineup.",
//       date: "2025-10-12",
//     },
//     {
//       id: 3,
//       image: "/banner3.jpg",
//       title: "Home Essentials",
//       description: "Exclusive discounts on home and kitchen products.",
//       date: "2025-10-14",
//     },
//   ]);

//   const handleDelete = (id: number) => {
//     setBanners((prev) => prev.filter((banner) => banner.id !== id));
//   };

//   return (
//     <main className="min-h-screen bg-gray-50 flex items-center justify-center py-8 px-4">
//       <div className="w-full max-w-7xl bg-white rounded-2xl shadow-md p-6 md:p-10">
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
//           🖼️ Banner List
//         </h2>

//         {/* Table view for large screens */}
//         <div className="hidden lg:block">
//           <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
//             <thead className="bg-blue-600 text-white text-sm uppercase">
//               <tr>
//                 <th className="py-3 px-4 text-left">Image</th>
//                 <th className="py-3 px-4 text-left">Title</th>
//                 <th className="py-3 px-4 text-left">Description</th>
//                 <th className="py-3 px-4 text-center">Date</th>
//                 <th className="py-3 px-4 text-center">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="text-gray-700 divide-y divide-gray-200">
//               {banners.map((banner) => (
//                 <tr
//                   key={banner.id}
//                   className="hover:bg-gray-50 transition-colors duration-200"
//                 >
//                   <td className="py-3 px-4">
//                     <img
//                       src={banner.image}
//                       alt={banner.title}
//                       className="w-16 h-16 object-cover rounded-lg border"
//                     />
//                   </td>
//                   <td className="py-3 px-4 font-semibold">{banner.title}</td>
//                   <td className="py-3 px-4">{banner.description}</td>
//                   <td className="py-3 px-4 text-center">{banner.date}</td>
//                   <td className="py-3 px-4 text-center space-x-3">
//                     <button className="text-gray-600 hover:text-blue-600 transition">
//                       <FiEye size={18} />
//                     </button>
//                     <button className="text-gray-600 hover:text-yellow-600 transition">
//                       <FiEdit size={18} />
//                     </button>
//                     <button
//                       onClick={() => handleDelete(banner.id)}
//                       className="text-gray-600 hover:text-red-600 transition"
//                     >
//                       <FiTrash2 size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}

//               {banners.length === 0 && (
//                 <tr>
//                   <td
//                     colSpan={5}
//                     className="text-center py-6 text-gray-500 italic"
//                   >
//                     No banners found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         {/* Responsive grid / card view for mobile & tablets */}
//         <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:hidden">
//           {banners.map((banner) => (
//             <div
//               key={banner.id}
//               className="bg-gray-100 rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col h-full"
//             >
//               <img
//                 src={banner.image}
//                 alt={banner.title}
//                 className="w-full h-40 object-cover rounded-lg mb-4"
//               />
//               <h3 className="font-bold text-gray-800 text-lg mb-1">
//                 {banner.title}
//               </h3>
//               <p className="text-gray-600 text-sm mb-2 line-clamp-2">
//                 {banner.description}
//               </p>
//               <p className="text-gray-500 text-xs mb-3">📅 {banner.date}</p>

//               <div className="flex justify-end gap-4 mt-auto">
//                 <button className="text-gray-600 hover:text-blue-600 transition">
//                   <FiEye size={18} />
//                 </button>
//                 <button className="text-gray-600 hover:text-yellow-600 transition">
//                   <FiEdit size={18} />
//                 </button>
//                 <button
//                   onClick={() => handleDelete(banner.id)}
//                   className="text-gray-600 hover:text-red-600 transition"
//                 >
//                   <FiTrash2 size={18} />
//                 </button>
//               </div>
//             </div>
//           ))}

//           {banners.length === 0 && (
//             <p className="text-center text-gray-500 italic col-span-full">
//               No banners found.
//             </p>
//           )}
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import { FiEye, FiEdit, FiTrash2, FiFilter, FiSearch, FiPlus } from "react-icons/fi";
import Link from "next/link";

type Banner = {
  id: number;
  image: string;
  title: string;
  description: string;
  date: string;
  category: string;
};

export default function BannerListPage() {
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: 1,
      image: "/banner1.jpg",
      title: "Big Summer Sale",
      description: "Up to 50% off on all electronics and fashion items.",
      date: "2025-10-10",
      category: "Electronics",
    },
    {
      id: 2,
      image: "/banner2.jpg",
      title: "Winter Collection",
      description: "Stay warm and stylish this winter.",
      date: "2025-10-14",
      category: "Fashion",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filtered = banners.filter(
    (b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categoryFilter === "All" || b.category === categoryFilter)
  );

  const handleDelete = (id: number) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center items-start py-8 px-4">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-md p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Banners</h1>
            <p className="text-sm text-gray-500">Manage and organize your banners here.</p>
          </div>
          <Link
            href="/banner/addbanner"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <FiPlus /> Add Banner
          </Link>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search banners..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none text-gray-700"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
          </select>

          <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
            <FiFilter className="text-gray-600" />
          </button>
        </div>

        {/* Table (Desktop) */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg">
            <thead className="bg-blue-600 text-white text-sm uppercase">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-center">Category</th>
                <th className="py-3 px-4 text-center">Date</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 divide-y divide-gray-200">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <img src={b.image} alt={b.title} className="w-16 h-16 object-cover rounded-lg" />
                  </td>
                  <td className="py-3 px-4 font-medium">{b.title}</td>
                  <td className="py-3 px-4">{b.description}</td>
                  <td className="py-3 px-4 text-center">{b.category}</td>
                  <td className="py-3 px-4 text-center">{b.date}</td>
                  <td className="py-3 px-4 text-center space-x-3">
                    <button className="text-blue-600 hover:text-blue-800"><FiEye /></button>
                    <button className="text-yellow-500 hover:text-yellow-700"><FiEdit /></button>
                    <button onClick={() => handleDelete(b.id)} className="text-red-500 hover:text-red-700">
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-5 text-center text-gray-500 italic">
                    No banners found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card layout (Mobile) */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:hidden">
          {filtered.map((b) => (
            <div key={b.id} className="bg-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <img src={b.image} alt={b.title} className="w-full h-40 object-cover rounded-lg mb-3" />
              <h3 className="font-semibold text-lg text-gray-800 mb-1">{b.title}</h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{b.description}</p>
              <p className="text-xs text-gray-500 mb-3">
                🏷 {b.category} • 📅 {b.date}
              </p>
              <div className="flex justify-end gap-3">
                <FiEye className="text-blue-600" />
                <FiEdit className="text-yellow-600" />
                <FiTrash2
                  onClick={() => handleDelete(b.id)}
                  className="text-red-600 cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
