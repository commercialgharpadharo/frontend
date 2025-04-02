"use client";
import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PropertySidebar from "@/components/Property/PropertySidebar";
import api from "@/utils/axiosInstace";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [allRooms, setAllRooms] = useState<null | []>(null);
  const [filters, setfilters] = useState({
    accommodationType: "",
    primeLocation: "",
    independent: "",
    type: "",
    rent: {
      min: 0,
      max: 100000,
    },
    facilities: [],
    isAvaliableFor: "UNISEX",
  });
  const getAllRooms = async () => {
    try {
      const response = await api.get("/room/all-rooms");
      if (response.status === 200) setAllRooms(response.data);
    } catch (error) {
      console.log(error);
      setAllRooms([]);
    }
  };

  useEffect(() => {
    getAllRooms();
  }, []);
  return (
    <div className="flex w-screen min-h-screen pt-36 px-36 pb-10 space-x-10">
      {/* Filter Sidebar */}
      <div className="w-96 relative">
        <PropertySidebar setFilters={setfilters} />
      </div>

      {/*  */}
      <div className="flex flex-col gap-5 w-full">
        {/* Header */}
        <div className="flex justify-between w-full item-center ">
          <div className="flex flex-col space-y-2">
            <h2 className="text-3xl font-bold">Property Listing</h2>
            <p className="text-sm text-netural">
              There are {allRooms?.length} properties to show
            </p>
          </div>
          <div className="flex  items-center space-x-2">
            <select className="p-2 border border-gray-300 rounded-lg">
              <option>Default Sorting</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Oldest</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {allRooms
            ? allRooms?.map((property, index) => {
                return <PropertyCard key={index} property={property} />;
              })
            : Array.from({ length: 6 }).map((_, index) => (
                <PropertyCardSkeleton key={index} />
              ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
