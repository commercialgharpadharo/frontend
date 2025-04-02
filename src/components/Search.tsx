import {
  MapPinIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";

export default function PropertySearch() {
  return (
    <div className=" p-6 rounded-xl shadow-xl w-[450px] z-40 py-12 text-netural relative overflow-hidden">
      <Image
        alt="illustration"
        objectFit="cover"
        layout="fill"
        src={"/assets/illustraion/blob-scene-haikei.svg"}
         className="-z-10"
      />
      {/* Tabs */}
      <div className="flex space-x-2">
        <button
          className={`px-4 py-2 rounded-t-lg font-semibold ${"bg-netural text-white"}`}
        >
          For Rent
        </button>
      </div>

      {/* Content */}
      <div className="p-4  rounded-xl rounded-tl-none shadow-lg">
        <h2 className="text-2xl font-bold ">Find Your Accessible Homes</h2>

        {/* Search Inputs */}
        <div className="mt-4 space-y-3">
          {/* Keyword Input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Enter Keyword..."
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary"
            />
          </div>

          {/* Property Types */}
          <div className="relative">
            <select className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary pl-10">
              <option>Property Types</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Villa</option>
            </select>
            <HomeIcon className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
          </div>

          {/* Location */}
          <div className="relative">
            <select className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary pl-10">
              <option>Orlando</option>
              <option>New York</option>
              <option>Los Angeles</option>
            </select>
            <MapPinIcon className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
          </div>

          {/* Rooms */}
          <div className="relative">
            <select className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary pl-10">
              <option>Rooms</option>
              <option>1 Room</option>
              <option>2 Rooms</option>
              <option>3+ Rooms</option>
            </select>
            <BuildingLibraryIcon className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
          </div>
        </div>

        {/* Price Range Slider */}
        <div className="mt-4">
          <p className="font-semibold text-gray-700">
            From <span className="font-bold">$30,000</span> -{" "}
            <span className="font-bold">$160,000</span>
          </p>
          <input
            type="range"
            min="30000"
            max="160000"
            className="w-full mt-2 accent-primary"
          />
        </div>

        {/* Buttons */}
        <div className="flex mt-4 space-x-3">
          <button className="flex-1 bg-buttons cursor-pointer text-white p-3 rounded-lg flex items-center justify-center space-x-2 group">
            <MagnifyingGlassIcon className="w-5 h-5 group-hover:scale-105 transition-all" />
            <span>Search Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
