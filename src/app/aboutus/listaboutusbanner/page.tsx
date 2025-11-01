"use client";

import { useState } from "react";
import Image from "next/image";
import { FiEdit, FiTrash2, FiEye, FiFilter } from "react-icons/fi";
import Link from "next/link";

type AboutBanner = {
  id: number;
  image: string;
  description: string;
  date: string;
};

export default function ListAboutUsBanner() {
  const [banners, setBanners] = useState<AboutBanner[]>([
    {
      id: 1,
      image: "/banner1.jpg",
      description: "We are committed to delivering innovative and high-quality solutions.",
      date: "2025-10-10",
    },
    {
      id: 2,
      image: "/banner2.jpg",
      description: "Our team focuses on customer satisfaction and long-term partnerships.",
      date: "2025-10-12",
    },
    {
      id: 3,
      image: "/banner3.jpg",
      description: "Dedicated to creating value and excellence through technology.",
      date: "2025-10-15",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredBanners = banners.filter((banner) =>
    banner.description.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setBanners(banners.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-7xl bg-white rounded-2xl shadow-sm p-6">
        {/* ======= HEADER SECTION ======= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">About Us Banners</h2>
            <p className="text-gray-500 text-sm">
              Manage your About Us banners and listings.
            </p>
          </div>
          <Link href="/aboutus/addaboutusbanner">
          <button className="mt-3 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium shadow transition">
            + Add Banner
          </button>
          </Link>
        </div>

        {/* ======= SEARCH BAR ======= */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
          <div className="flex items-center w-full sm:w-2/3 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <input
              type="text"
              placeholder="Search banners..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm text-gray-700"
            />
          </div>

          <select className="w-full sm:w-1/4 border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 text-sm focus:ring-blue-500">
            <option>All Categories</option>
            <option>Company</option>
            <option>Team</option>
            <option>Mission</option>
            <option>Vision</option>
          </select>

          <button className="border border-gray-200 p-2 rounded-lg hover:bg-gray-100 transition">
            <FiFilter className="text-gray-600" size={18} />
          </button>
        </div>

        {/* ======= TABLE SECTION ======= */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg text-sm md:text-base">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Banner Image</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-center">Date</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBanners.map((banner) => (
                <tr key={banner.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <Image
                      src={banner.image}
                      alt="Banner"
                      width={60}
                      height={60}
                      className="rounded-lg object-cover border"
                    />
                  </td>
                  <td className="py-3 px-4 max-w-md truncate text-gray-700">
                    {banner.description}
                  </td>
                  <td className="py-3 px-4 text-center text-gray-700">{banner.date}</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex justify-center space-x-3">
                      <button className="text-blue-600 hover:text-blue-800">
                        <FiEye size={18} />
                      </button>
                      <button className="text-yellow-500 hover:text-yellow-700">
                        <FiEdit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(banner.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBanners.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No banners found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ======= MOBILE VIEW ======= */}
        <div className="mt-6 md:hidden space-y-4">
          {filteredBanners.map((banner) => (
            <div
              key={banner.id}
              className="bg-gray-100 rounded-xl p-4 shadow-sm border border-gray-200"
            >
              <div className="flex items-center space-x-3 mb-3">
                <Image
                  src={banner.image}
                  alt="Banner"
                  width={60}
                  height={60}
                  className="rounded-lg object-cover border"
                />
                <div>
                  <p className="text-gray-700 text-sm font-medium">
                    {banner.description.length > 50
                      ? banner.description.slice(0, 50) + "..."
                      : banner.description}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">{banner.date}</p>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <FiEye className="text-blue-600 cursor-pointer" />
                <FiEdit className="text-yellow-500 cursor-pointer" />
                <FiTrash2
                  onClick={() => handleDelete(banner.id)}
                  className="text-red-600 cursor-pointer"
                />
              </div>
            </div>
          ))}

          {filteredBanners.length === 0 && (
            <p className="text-center text-gray-500 italic">No banners found.</p>
          )}
        </div>
      </div>
    </div>
  );
}
