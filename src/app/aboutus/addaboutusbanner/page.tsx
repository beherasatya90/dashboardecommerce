"use client";

import { useState } from "react";
import Image from "next/image";

export default function AddAboutUsBanner() {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle image upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setImage(imgUrl);
    }
  };

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      image,
      description,
    };

    console.log("About Us Banner Payload:", payload);

    // Simulate upload delay
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Banner Added Successfully ✅");
      setDescription("");
      setImage(null);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-6 md:p-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              🖼️ Add About Us Banner
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Upload an image and description for the About Us section.
            </p>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Image Upload */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Banner Image <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-2/3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              {image && (
                <div className="relative w-32 h-32 rounded-lg overflow-hidden border shadow-sm">
                  <Image
                    src={image}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write something about your company..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              rows={5}
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-6 py-3 rounded-lg text-white font-semibold transition ${
                isSubmitting
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Add Banner"}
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
