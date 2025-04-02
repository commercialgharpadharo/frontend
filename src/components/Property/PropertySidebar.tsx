"use client";
import { useState } from "react";

const PropertySidebar: React.FC<{ setFilters: React.Dispatch<React.SetStateAction<{ accommodationType: string; primeLocation: string; independent: string; type: string; rent: { min: number; max: number; }; facilities: string[]; isAvaliableFor: string; }>> }> = ({ setFilters }) => {
  const [priceRange, setPriceRange] = useState([30000, 160000]);

  return (
    <div className="bg-[#fafbfa] p-6 rounded-xl w-96 shadow-lg sticky top-0 left-0">
      <h2 className="text-lg font-bold mb-4">Advance Search</h2>

      {/* Dropdowns */}
      {[
        "Province/State",
        "Property Labels",
        "Rooms",
        "Baths",
        "Beds",
        "Garages",
      ].map((label) => (
        <div key={label} className="mb-3 text-sm">
          <select className="w-full p-2 border border-gray-200 rounded-lg bg-white py-3">
            <option>{label}: Any</option>
          </select>
        </div>
      ))}

      {/* Price Range */}
      <div className="mb-4">
        <label className="block text-sm font-semibold">
          From ${priceRange[0].toLocaleString()} - $
          {priceRange[1].toLocaleString()}
        </label>
        <input
          type="range"
          min="30000"
          max="160000"
          value={priceRange[0]}
          onChange={(e) =>
            setPriceRange([parseInt(e.target.value), priceRange[1]])
          }
          className="w-full accent-yellow-500"
        />
      </div>

      {/* Checkboxes */}
      <div className="grid grid-cols-2 gap-2 text-sm">
        {[
          "Heating system",
          "Outdoor area",
          "Outdoor spa",
          "Study",
          "Swimming pool",
          "Tennis court",
        ].map((feature) => (
          <label key={feature} className="flex items-center gap-2">
            <input type="checkbox" className="accent-yellow-500" />
            {feature}
          </label>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-5 flex justify-between">
        <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg flex items-center">
          🔍 Search
        </button>
        <button className="text-gray-500 text-sm">Clear All</button>
      </div>
    </div>
  );
};

export default PropertySidebar;
