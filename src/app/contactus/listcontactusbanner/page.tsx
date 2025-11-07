"use client";

import Link from "next/link";
import { FiPlus } from "react-icons/fi";

export default function ContactBannerListPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6 md:p-10 space-y-6">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Contact Banners</h1>
            <p className="text-sm text-gray-500">
              Manage the hero banner that appears on your contact page.
            </p>
          </div>

          <Link
            href="/contactus/addcontactusbanner"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <FiPlus /> Add Banner
          </Link>
        </header>

        <section className="border border-dashed border-gray-300 rounded-xl p-8 text-center text-gray-500">
          <p className="text-base font-medium mb-2">No contact banner configured yet</p>
          <p className="text-sm mb-6">
            Once you create a banner, it will appear here for further management.
          </p>
          <Link
            href="/contactus/addcontactusbanner"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <FiPlus /> Create Contact Banner
          </Link>
        </section>
      </div>
    </main>
  );
}


