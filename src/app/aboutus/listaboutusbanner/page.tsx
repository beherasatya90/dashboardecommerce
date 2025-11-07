"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiTrash2, FiPlus, FiRefreshCw } from "react-icons/fi";
import { getAbout, deleteAbout, getImageUrl } from "@/api";

type AboutContent = {
  _id: string;
  bannerImages?: string[];
  textOnBanner?: string;
  whatWeDo?: Array<{
    title?: string;
    description?: string;
    image?: string[];
  }>;
  sections?: Array<{
    heading?: string;
    title?: string;
    place?: string;
    description?: string;
    image?: string[];
  }>;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export default function ListAboutUsBanner() {
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchAbout = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAbout();
      setAbout(response?.data || null);
    } catch (err: any) {
      console.error("Error fetching about content:", err);
      setError(err?.response?.data?.message || "Failed to load about content");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleDelete = async () => {
    if (!about?._id) return;
    if (!confirm("This will remove the About content. Continue?")) return;

    try {
      setDeleting(true);
      await deleteAbout(about._id);
      setAbout(null);
      alert("About content deleted successfully ✅");
    } catch (err: any) {
      console.error("Error deleting about content:", err);
      alert(err?.response?.data?.message || "Failed to delete about content ❌");
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return "—";
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center gap-3 text-gray-600">
          <FiRefreshCw className="h-5 w-5 animate-spin" />
          <span>Loading about content...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 flex justify-center">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-sm p-6 space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">About Page Content</h1>
            <p className="text-sm text-gray-500">
              Manage the banners, sections, and messages displayed on your About page.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAbout}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-100"
            >
              <FiRefreshCw /> Refresh
            </button>
            <Link href="/aboutus/addaboutusbanner" className="inline-flex">
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                <FiPlus /> {about ? "Add New Content" : "Create Content"}
              </button>
            </Link>
          </div>
        </header>

        {error && (
          <div className="rounded-lg bg-red-100 text-red-700 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {!about ? (
          <div className="border border-dashed border-gray-300 rounded-2xl p-10 text-center text-gray-500">
            <p className="text-lg font-medium mb-2">No About content found</p>
            <p className="text-sm mb-6">
              Create a new About page entry to showcase your organisation's story.
            </p>
            <Link href="/aboutus/addaboutusbanner" className="inline-flex">
              <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                Create About Content
              </button>
            </Link>
          </div>
        ) : (
          <>
            <section className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-800">Banner</h2>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  about.isActive ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
                }`}>
                  {about.isActive ? "Visible" : "Hidden"}
                </span>
              </div>
              {about.textOnBanner && (
                <p className="text-gray-700 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  {about.textOnBanner}
                </p>
              )}
              {about.bannerImages?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {about.bannerImages.map((img, idx) => (
                    <Image
                      key={`${img}-${idx}`}
                      src={getImageUrl(img)}
                      alt={`Banner ${idx + 1}`}
                      width={400}
                      height={240}
                      className="h-48 w-full object-cover rounded-xl border"
                    />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No banner images uploaded.</p>
              )}
            </section>

            {about.whatWeDo && about.whatWeDo.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">What We Do</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {about.whatWeDo.map((item, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4 space-y-3">
                      {item.title && <h3 className="font-semibold text-gray-800">{item.title}</h3>}
                      {item.description && <p className="text-sm text-gray-600">{item.description}</p>}
                      {item.image && item.image.length > 0 && (
                        <Image
                          src={getImageUrl(item.image[0])}
                          alt={item.title || "What we do"}
                          width={320}
                          height={200}
                          className="h-36 w-full object-cover rounded-lg"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {about.sections && about.sections.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-800">Highlighted Sections</h2>
                <div className="space-y-4">
                  {about.sections.map((section, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-5 space-y-3">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                          {section.heading && (
                            <h3 className="text-base font-semibold text-gray-800">{section.heading}</h3>
                          )}
                          {section.title && (
                            <p className="text-sm text-gray-600">{section.title}</p>
                          )}
                        </div>
                        {section.place && (
                          <span className="text-xs font-medium text-blue-600 bg-blue-50 rounded-full px-3 py-1 self-start md:self-auto">
                            {section.place}
                          </span>
                        )}
                      </div>
                      {section.description && (
                        <p className="text-sm text-gray-600">{section.description}</p>
                      )}
                      {section.image && section.image.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {section.image.map((img, idx) => (
                            <Image
                              key={`${img}-${idx}`}
                              src={getImageUrl(img)}
                              alt={section.heading || "Section image"}
                              width={260}
                              height={160}
                              className="h-32 w-full object-cover rounded-lg border"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <footer className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-gray-200 pt-4">
              <div className="text-xs text-gray-500">
                <p>Created: {formatDate(about.createdAt)}</p>
                <p>Last updated: {formatDate(about.updatedAt)}</p>
              </div>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-60"
              >
                <FiTrash2 /> {deleting ? "Removing..." : "Delete Content"}
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
