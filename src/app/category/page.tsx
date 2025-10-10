'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';

type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Latest gadgets, phones, and accessories.',
    image: '/api/placeholder/60/60',
  },
  {
    id: '2',
    name: 'Fashion',
    description: 'Trendy clothing, shoes, and accessories.',
    image: '/api/placeholder/60/60',
  },
  {
    id: '3',
    name: 'Home & Kitchen',
    description: 'Essentials for modern homes and kitchens.',
    image: '/api/placeholder/60/60',
  },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(mockCategories);

  const handleDelete = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage all product categories for your store.
          </p>
        </div>
        <Link href="/Addcategory">
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm transition">
            <FiPlus className="mr-2 h-4 w-4" />
            Add Category
          </button>
        </Link>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white shadow rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition"
          >
            <div className="flex items-center gap-4">
              <img
                src={category.image}
                alt={category.name}
                className="w-16 h-16 rounded-lg object-cover bg-gray-200"
              />
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {category.name}
                </h2>
                <p className="text-sm text-gray-600">{category.description}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <button className="text-gray-400 hover:text-blue-500">
                <FiEdit className="h-5 w-5" />
              </button>
              <button
                className="text-gray-400 hover:text-red-500"
                onClick={() => handleDelete(category.id)}
              >
                <FiTrash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
