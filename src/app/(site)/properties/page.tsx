"use client";

import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PropertySidebar from "@/components/Property/PropertySidebar";
import api from "@/utils/axiosInstace";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/20/solid";
import React, { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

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

  const getAllRooms = async () => {
    try {
      const response = await api.get("/room/all-rooms", { params: filters });
      if (response.status === 200) setAllRooms(response.data);
    } catch (error) {
      console.error(error);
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
        search: params.get("keyword") || "",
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

  // ✅ Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.search) params.set("search", filters.search);
    if (filters.type) params.set("type", filters.type);
    if (filters.accommodationType)
      params.set("accommodationType", filters.accommodationType);
    if (filters.primeLocation)
      params.set("primeLocation", filters.primeLocation);
    if (filters.independent) params.set("independent", filters.independent);
    if (filters.isAvaliableFor)
      params.set("isAvaliableFor", filters.isAvaliableFor);
    if (filters.furnished) params.set("furnished", filters.furnished);
    if (filters.rent.min !== 0)
      params.set("rentMin", filters.rent.min.toString());
    if (filters.rent.max !== 100000)
      params.set("rentMax", filters.rent.max.toString());
    filters.facilities.forEach((fac) => params.append("facilities", fac));

    router.push(`?${params.toString()}`);
  }, [filters]);

  // ✅ Fetch rooms every time filters change
  useEffect(() => {
    getAllRooms();
  }, [filters]);

  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <div className="flex flex-col lg:flex-row w-screen min-h-screen pt-36 px-3 lg:px-36 pb-10 space-x-10">
        <div
          className={`fixed w-full lg:w-[590px] z-40 top-20 lg:top-0 overflow-y-auto ${
            isOpen ? "-translate-x-2" : "-translate-x-[1000px]"
          } lg:translate-x-0 lg:relative`}
          style={{
            maxHeight: typeof window !== "undefined" && window?.innerWidth < 768 ? "calc(100vh - 5rem)" : undefined,
          }}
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
