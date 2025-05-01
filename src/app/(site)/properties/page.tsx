"use client";

import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PropertySidebar from "@/components/Property/PropertySidebar";
import api from "@/utils/axiosInstace";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/20/solid";
import React, { Suspense, useEffect, useState } from "react";

const Page = () => {
  const [allRooms, setAllRooms] = useState<Property[] | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const [filters, setFilters] = useState<Filters>({
    search: "",
    type: "",
    accommodationType: "",
    primeLocation: "",
    independent: "",
    isAvaliableFor: "",
    furnished: "",
    rent: { min: 0, max: 100000 },
    facilities: [],
  });

  const [fetching, setFetching] = useState(false);

  const getAllRooms = async () => {
    if (fetching) return;
    setFetching(true);
    try {
      const response = await api.get("/room/all-rooms", { params: filters });
      if (response.status === 200) setAllRooms(response.data);
      setFetching(false);
    } catch (error) {
      console.error(error);
      setFetching(false);
      setAllRooms([]);
    }
  };

  // ✅ Load filters from URL on initial render
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Client-side-only code
      const params = new URLSearchParams(window?.location?.search);
      console.log(params);

      const urlFilters: Filters = {
        search: params.get("search") || "",
        type: params.get("type") || "",
        accommodationType: params.get("accommodationType") || "",
        primeLocation: params.get("primeLocation") || "",
        independent: params.get("independent") || "",
        isAvaliableFor: params.get("isAvaliableFor") || "",
        furnished: params.get("furnished") || "",
        rent: {
          min: parseInt(params.get("rentMin") || "0"),
          max: parseInt(params.get("rentMax") || "100000"),
        },
        facilities: params.getAll("facilities") || [],
      };

      setFilters(urlFilters);
    }
  }, []);

  // ✅ Fetch rooms every time filters change
  useEffect(() => {
    getAllRooms();
  }, []);

  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <div className="flex flex-col lg:flex-row w-screen  pt-36 px-3 lg:px-36 pb-10 space-x-10 min-h-[250vh]">
        <div
          className={`fixed w-screen lg:w-[590px] max-h-screen lg:min-h-[113vh] z-[999] lg:z-40 top-0 lg:top-0 overflow-y-scroll lg:overflow-y-hidden ${
            isOpen ? "-translate-x-2" : "-translate-x-[1000px]"
          } lg:translate-x-0 lg:relative`}
        >
          <PropertySidebar
            getAllRooms={getAllRooms}
            setIsOpen={setIsOpen}
            classname="lg:fixed top-0"
            filters={filters}
            setFilters={setFilters}
          />
        </div>

        <div className="flex flex-col gap-5 w-full">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold">Property Listing</h2>
            <AdjustmentsHorizontalIcon
              onClick={() => setIsOpen(!isOpen)}
              className="w-5 cursor-pointer lg:hidden"
            />
          </div>
          <p className="text-sm text-neutral">
            {allRooms?.length || 0} properties found
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {allRooms
              ? allRooms.map((property, index) => (
                  <PropertyCard key={index} property={property} />
                ))
              : Array.from({ length: 6 }).map((_, index) => (
                  <PropertyCardSkeleton key={index} />
                ))}
          </div>
        </div>
      </div>
    </Suspense>
  );
};

export default Page;
