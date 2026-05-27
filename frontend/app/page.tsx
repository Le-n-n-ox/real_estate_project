"use client";

import { useEffect, useState } from "react";

// Updated interface to include our new dynamic image URL
interface House {
  id: number;
  price: number;
  title: string;
  location: string;
  image_url?: string;
}

export default function Home() {
  const [houses, setHouses] = useState<House[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/houses/")
      .then((res) => res.json())
      .then((data) => {
        // SAFEGUARD: If backend returns a single object instead of an array, wrap it in an array
        if (Array.isArray(data)) {
          setHouses(data);
        } else if (data && typeof data === "object") {
          setHouses([data]);
        } else {
          setHouses([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching houses:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <header className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Find Your Next Home in Kenya</h1>
        <p className="text-gray-600 mt-2">Browse the latest verified properties listed by local agents.</p>
      </header>

      {loading ? (
        <div className="text-center text-xl text-gray-600">Loading properties...</div>
      ) : houses.length === 0 ? (
        <div className="text-center text-xl text-gray-500 max-w-md mx-auto bg-white p-8 rounded-lg shadow">
          No properties found. Use the backend /docs page to add your first house listing!
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {houses.map((house) => (
            <div key={house.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">

              {/* Dynamic Image Handling */}
              <div className="h-48 relative bg-gray-200">
                {house.image_url ? (
                  <img
                    src={house.image_url}
                    alt={house.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-emerald-600 flex items-center justify-center text-white text-lg font-semibold">
                    🏠 Property Image
                  </div>
                )}
              </div>

              <div className="p-6">
                <span className="text-emerald-600 font-bold text-sm tracking-wide uppercase">For Sale</span>
                <h2 className="text-xl font-bold text-gray-900 mt-1 mb-2">{house.title}</h2>
                <p className="text-gray-500 text-sm mb-4">📍 {house.location}</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  {/* Replace your price span on line 76 with this code */}
                  <span className="text-2xl font-black text-gray-900">
                    Ksh {house.price ? house.price.toLocaleString() : "0"}
                  </span>
                  <button className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}