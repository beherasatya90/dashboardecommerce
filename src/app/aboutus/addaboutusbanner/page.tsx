"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  createAbout,
  uploadAboutImage,
  getImageUrl,
} from "@/api";

type WhatWeDoInput = {
  title: string;
  description: string;
  imageFile: File | null;
  imagePreview: string;
};

type SectionInput = {
  heading: string;
  title: string;
  place: string;
  description: string;
  imageFile: File | null;
  imagePreview: string;
};

export default function AddAboutUsBanner() {
  const router = useRouter();
  const [textOnBanner, setTextOnBanner] = useState("");
  const [bannerFiles, setBannerFiles] = useState<File[]>([]);
  const [bannerPreviews, setBannerPreviews] = useState<string[]>([]);
  const [whatWeDo, setWhatWeDo] = useState<WhatWeDoInput[]>([
    { title: "", description: "", imageFile: null, imagePreview: "" },
  ]);
  const [sections, setSections] = useState<SectionInput[]>([
    {
      heading: "",
      title: "",
      place: "",
      description: "",
      imageFile: null,
      imagePreview: "",
    },
  ]);
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleBannerSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setBannerFiles((prev) => [...prev, ...files]);
    const previews = files.map((file) => URL.createObjectURL(file));
    setBannerPreviews((prev) => [...prev, ...previews]);
  };

  const removeBanner = (index: number) => {
    setBannerFiles((prev) => prev.filter((_, i) => i !== index));
    setBannerPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleWhatWeDoChange = (
    index: number,
    field: keyof Omit<WhatWeDoInput, "imageFile" | "imagePreview">,
    value: string
  ) => {
    setWhatWeDo((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleWhatWeDoImage = (index: number, file: File | null) => {
    setWhatWeDo((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        imageFile: file,
        imagePreview: file ? URL.createObjectURL(file) : "",
      };
      return updated;
    });
  };

  const addWhatWeDo = () => {
    setWhatWeDo((prev) => [
      ...prev,
      { title: "", description: "", imageFile: null, imagePreview: "" },
    ]);
  };

  const removeWhatWeDo = (index: number) => {
    setWhatWeDo((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSectionChange = (
    index: number,
    field: keyof Omit<SectionInput, "imageFile" | "imagePreview">,
    value: string
  ) => {
    setSections((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSectionImage = (index: number, file: File | null) => {
    setSections((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        imageFile: file,
        imagePreview: file ? URL.createObjectURL(file) : "",
      };
      return updated;
    });
  };

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      {
        heading: "",
        title: "",
        place: "",
        description: "",
        imageFile: null,
        imagePreview: "",
      },
    ]);
  };

  const removeSection = (index: number) => {
    setSections((prev) => prev.filter((_, i) => i !== index));
  };

  const extractImageKey = (response: any): string | null => {
    if (!response) return null;
    if (typeof response === "string") return response;
    if (response.key) return response.key;
    if (response.imageKey) return response.imageKey;
    if (response?.data?.key) return response.data.key;
    if (response?.data?.imageKey) return response.data.imageKey;
    return null;
  };

  const uploadFileAndGetKey = async (file: File): Promise<string | null> => {
    const res = await uploadAboutImage(file);
    const key = extractImageKey(res);
    if (!key) {
      throw new Error("Failed to get uploaded image key");
    }
    return key;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!bannerFiles.length) {
      setMessage({ type: "error", text: "Please upload at least one banner image" });
      return;
    }

    setLoading(true);

    try {
      const bannerKeys = await Promise.all(
        bannerFiles.map(async (file) => uploadFileAndGetKey(file))
      );

      const whatWeDoPayload = await Promise.all(
        whatWeDo.map(async (item) => {
          const hasContent = item.title || item.description || item.imageFile;
          if (!hasContent) return null;

          let imageKeys: string[] | undefined;
          if (item.imageFile) {
            const key = await uploadFileAndGetKey(item.imageFile);
            if (key) {
              imageKeys = [key];
            }
          }

          return {
            title: item.title || undefined,
            description: item.description || undefined,
            image: imageKeys,
          };
        })
      );

      const sectionsPayload = await Promise.all(
        sections.map(async (section) => {
          const hasContent =
            section.heading ||
            section.title ||
            section.place ||
            section.description ||
            section.imageFile;

          if (!hasContent) return null;

          let imageKeys: string[] | undefined;
          if (section.imageFile) {
            const key = await uploadFileAndGetKey(section.imageFile);
            if (key) {
              imageKeys = [key];
            }
          }

          return {
            heading: section.heading || undefined,
            title: section.title || undefined,
            place: section.place || undefined,
            description: section.description || undefined,
            image: imageKeys,
          };
        })
      );

      const payload = {
        bannerImages: bannerKeys.filter(Boolean) as string[],
        textOnBanner: textOnBanner || undefined,
        whatWeDo: whatWeDoPayload.filter((item): item is NonNullable<typeof item> => Boolean(item)),
        sections: sectionsPayload.filter((item): item is NonNullable<typeof item> => Boolean(item)),
        isActive,
      };

      const response = await createAbout(payload);

      setMessage({
        type: "success",
        text: response?.message || "About content created successfully! ✅",
      });

      setTimeout(() => {
        router.push("/aboutus/listaboutusbanner");
      }, 1500);
    } catch (error: any) {
      console.error("Error creating about content:", error);
      setMessage({
        type: "error",
        text: error?.response?.data?.message || error?.message || "Failed to create about content.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-6 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">✨ Create About Page Content</h2>
            <p className="text-gray-500 text-sm mt-1">
              Upload banners, describe what you do, and highlight key sections of your organisation.
            </p>
          </div>
        </div>

        {message && (
          <div
            className={`mb-6 rounded-lg px-4 py-3 text-sm font-medium ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Banner Images</h3>
              <label className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-blue-700">
                Upload Images
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleBannerSelect}
                />
              </label>
            </div>
            <p className="text-sm text-gray-500">
              Add one or more images that will appear on the top of your About page.
            </p>

            {bannerPreviews.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {bannerPreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={preview}
                      alt={`Banner ${index + 1}`}
                      width={320}
                      height={200}
                      className="h-40 w-full object-cover rounded-xl border"
                    />
                    <button
                      type="button"
                      onClick={() => removeBanner(index)}
                      className="absolute top-2 right-2 px-2 py-1 text-xs bg-black/60 text-white rounded-md opacity-0 group-hover:opacity-100 transition"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center text-sm text-gray-500">
                No banner images selected yet.
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text on Banner
              </label>
              <textarea
                value={textOnBanner}
                onChange={(e) => setTextOnBanner(e.target.value)}
                rows={3}
                placeholder="Share a powerful statement to display on top of the About page."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              Show this content on the About page
            </label>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">What We Do</h3>
              <button
                type="button"
                onClick={addWhatWeDo}
                className="text-sm text-blue-600 font-medium hover:underline"
              >
                + Add Item
              </button>
            </div>
            <p className="text-sm text-gray-500">
              Highlight key areas of expertise or services your organisation offers.
            </p>

            <div className="space-y-6">
              {whatWeDo.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-4 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        value={item.title}
                        onChange={(e) => handleWhatWeDoChange(index, "title", e.target.value)}
                        placeholder="e.g., Innovative Solutions"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={item.description}
                        onChange={(e) => handleWhatWeDoChange(index, "description", e.target.value)}
                        rows={3}
                        placeholder="Explain this service or capability."
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <label className="text-sm font-medium text-gray-700">
                      Thumbnail Image
                    </label>
                    <label className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 cursor-pointer hover:bg-gray-50">
                      {item.imageFile ? "Change Image" : "Upload Image"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleWhatWeDoImage(index, e.target.files?.[0] || null)}
                      />
                    </label>
                    {item.imagePreview && (
                      <Image
                        src={item.imagePreview}
                        alt="What we do preview"
                        width={96}
                        height={96}
                        className="rounded-lg object-cover border"
                      />
                    )}
                    {whatWeDo.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeWhatWeDo(index)}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Featured Sections</h3>
              <button
                type="button"
                onClick={addSection}
                className="text-sm text-blue-600 font-medium hover:underline"
              >
                + Add Section
              </button>
            </div>
            <p className="text-sm text-gray-500">
              Showcase milestones, locations, or stories about your organisation.
            </p>

            <div className="space-y-6">
              {sections.map((section, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-4 space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Heading</label>
                      <input
                        value={section.heading}
                        onChange={(e) => handleSectionChange(index, "heading", e.target.value)}
                        placeholder="e.g., Our Journey"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        value={section.title}
                        onChange={(e) => handleSectionChange(index, "title", e.target.value)}
                        placeholder="e.g., Over a decade of excellence"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Place</label>
                      <input
                        value={section.place}
                        onChange={(e) => handleSectionChange(index, "place", e.target.value)}
                        placeholder="e.g., Bengaluru, India"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={section.description}
                        onChange={(e) => handleSectionChange(index, "description", e.target.value)}
                        rows={3}
                        placeholder="Tell a story or highlight an achievement."
                        className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <label className="text-sm font-medium text-gray-700">Section Image</label>
                    <label className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 cursor-pointer hover:bg-gray-50">
                      {section.imageFile ? "Change Image" : "Upload Image"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleSectionImage(index, e.target.files?.[0] || null)}
                      />
                    </label>
                    {section.imagePreview && (
                      <Image
                        src={section.imagePreview}
                        alt="Section preview"
                        width={96}
                        height={96}
                        className="rounded-lg object-cover border"
                      />
                    )}
                    {sections.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSection(index)}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-xl font-semibold shadow transition"
            >
              {loading ? "Submitting..." : "Save About Content"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}




// "use client";

// import { useState } from "react";
// import Image from "next/image";

// export default function AddAboutUsBanner() {
//   const [image, setImage] = useState<string | null>(null);
//   const [description, setDescription] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       const imgUrl = URL.createObjectURL(file);
//       setImage(imgUrl);
//     }
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     const payload = { image, description };
//     console.log("About Us Banner Payload:", payload);

//     setTimeout(() => {
//       setIsSubmitting(false);
//       alert("Banner Added Successfully ✅");
//       setDescription("");
//       setImage(null);
//     }, 1000);
//   };

//   return (
//     <main className="min-h-screen w-full flex items-center justify-center bg-gray-50 overflow-hidden">
//       <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-6 sm:p-8">
//         {/* Header */}
//         <div className="text-center mb-5">
//           <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
//             🖼️ Add About Us Banner
//           </h2>
//           <p className="text-gray-500 text-xs sm:text-sm mt-1">
//             Upload a banner image and short description for the About Us section.
//           </p>
//         </div>

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-5"
//         >
//           {/* Image Upload */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Banner Image <span className="text-red-500">*</span>
//             </label>
//             <div className="flex flex-col sm:flex-row items-center gap-3">
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 className="w-full sm:w-2/3 text-xs text-gray-700 border border-gray-300 rounded-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-1.5"
//               />
//               {image && (
//                 <div className="relative w-24 h-24 rounded-md overflow-hidden border shadow-sm">
//                   <Image src={image} alt="Preview" fill className="object-cover" />
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Description */}
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-1">
//               Description <span className="text-red-500">*</span>
//             </label>
//             <textarea
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Write a short description..."
//               className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
//               rows={3}
//               required
//             />
//           </div>

//           {/* Submit Button */}
//           <div className="flex justify-end">
//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={`px-4 py-2 rounded-md text-sm font-medium text-white transition ${
//                 isSubmitting
//                   ? "bg-blue-400 cursor-not-allowed"
//                   : "bg-blue-600 hover:bg-blue-700"
//               }`}
//             >
//               {isSubmitting ? "Submitting..." : "Save Banner"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </main>
//   );
// }
