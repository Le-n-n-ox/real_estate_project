"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddHouse() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null); // <-- State for file
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      setMessage("❌ Please select a property image.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    // Because we are sending a real file, we MUST use FormData instead of JSON stringify
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("location", location);
    formData.append("image", imageFile); // Appends the file safely

    try {
      const response = await fetch("http://127.0.0.1:8000/houses/", {
        method: "POST",
        body: formData, // Sending raw form-data directly
      });

      if (response.ok) {
        setMessage("✅ Property listed with real image successfully!");
        setTimeout(() => {
          router.push("/");
        }, 2000);
      } else {
        setMessage("❌ Failed to add property. Check backend constraints.");
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Network error. Is your backend server running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">List a New Property</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Property Title</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Price (Ksh)</label>
              <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" required value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md text-gray-900" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Property Image</label>
              <input
                type="file"
                accept="image/*"
                required
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setImageFile(e.target.files[0]);
                  }
                }}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
              />
            </div>

            {message && <div className="p-3 text-sm text-center font-medium bg-gray-50 rounded">{message}</div>}

            <button type="submit" disabled={isSubmitting} className="w-full py-2 px-4 text-white bg-emerald-600 hover:bg-emerald-700 rounded-md shadow disabled:opacity-50">
              {isSubmitting ? "Uploading Property..." : "Publish Listing"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}