"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import PropertyCard from "../Property/PropertyCard";
import PropertyCardSkeleton from "../Property/PropertyCardSkeleton";

export interface Property {
  _id: string;
  name: string;
  accommodationType: string;
  primeLocation: string;
  googleMapsLocation: string;
  independent: boolean;
  type: string;
  rent: number;
  facilities: string[];
  owner: {
    _id: string;
    name: string;
    photo: string;
  };
  images: string[];
  description: string;
  availability: boolean;
  admin_permission: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function PropertiesPage() {
  const [roomType, setRoomType] = useState("All");
  const [properties, setProperties] = useState<Property[] | null>(null);

  const getData = async () => {
    setProperties(null);
    const response = await axios.get(
      `${
        process.env.NEXT_PUBLIC_BASE_URL
      }/room/featured-rooms/${roomType.toUpperCase()}`,
      { withCredentials: true }
    );
    setProperties(response.data);
  };

  useEffect(() => {
    getData();
  }, [roomType]);

  return (
    <div className="flex flex-col p-36 w-screen min-h-screen">
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <h2 className="text-5xl font-bold text-neutral z-10 leading-14">
            Discover Latest <br />
            Properties
          </h2>
          <div className="bg-buttons w-36 h-[2.5px] z-0 mt-2"></div>
        </div>

        {/* Filter Form */}
        <form className="flex space-x-3">
          {["All", "PG", "1BHK", "2BHK"].map((type) => (
            <button
              key={type}
              onClick={(e) => {
                e.preventDefault();
                setRoomType(type);
              }}
              className={`py-2 px-5 font-medium rounded-full  text-sm  shadow ${
                roomType === type ? "bg-buttons text-white" : "bg-white"
              }`}
            >
              {type}
            </button>
          ))}
        </form>
      </div>

      {/* Render Property Cards */}
      <div className="grid grid-cols-3 gap-4 mt-5 place-items-center">
        {properties
          ? properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))
          : Array.from({ length: 3 }).map((_, i) => <PropertyCardSkeleton key={i} />)}
      </div>
    </div>
  );
}
