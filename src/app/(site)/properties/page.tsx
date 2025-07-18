"use client"


import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PropertySidebar from "@/components/Property/PropertySidebar";
import api from "@/utils/axiosInstace";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/20/solid";
import React, { Suspense, useEffect, useState } from "react";

const Page = () => {
  const [allRooms, setAllRooms] = useState<Property[] | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [filtersLoaded, setFiltersLoaded] = useState(false);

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
      console.log("Fetching rooms with filters:", filters);
      const response = await api.get("/room/all-rooms", { params: filters });
      if (response.status === 200) setAllRooms(response.data);
      setFetching(false);
    } catch (error) {
      console.error("API error:", error);
      setFetching(false);
      setAllRooms([]);
    }
  };

  // Load filters from URL on initial render
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);

      // Only update if we have search params
      if (params.toString()) {
        console.log("URL params found:", params.toString());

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

        console.log("Setting filters from URL:", urlFilters);
        setFilters(urlFilters);
      }

      setFiltersLoaded(true);
    }
  }, []);

  // Fetch rooms every time filters change, but only after initial load
  useEffect(() => {
    if (filtersLoaded) {
      getAllRooms();
    }
  }, [filters, filtersLoaded]);

  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <div className="flex flex-col lg:flex-row w-screen pt-36 px-3 lg:px-36 pb-10 space-x-10 min-h-[250vh]">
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

          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-neutral">
              {allRooms?.length || 0} properties found
            </p>

            {/* Show active filters */}
            {(filters.search || filters.type || filters.primeLocation) && (
              <div className="flex flex-wrap gap-2 ml-2">
                {filters.search && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Search: {filters.search}
                  </span>
                )}
                {filters.type && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Type: {filters.type}
                  </span>
                )}
                {filters.primeLocation && (
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    Location: {filters.primeLocation}
                  </span>
                )}
              </div>
            )}
          </div>

          {fetching ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <PropertyCardSkeleton key={index} />
              ))}
            </div>
          ) : allRooms && allRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
              {allRooms.map((property, index) => (
                <PropertyCard key={property._id || index} property={property} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters to find more properties.
                </p>
                <button
                  onClick={() => {
                    setFilters({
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
                  }}
                  className="px-4 py-2 bg-buttons text-white rounded hover:bg-blue-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Suspense>
  );
};

export default Page;
