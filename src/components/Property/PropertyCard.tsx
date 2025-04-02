import amenities from "@/utils/amenities";
import { BookmarkIcon, MapPinIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

interface Owner {
  _id: string;
  name: string;
  photo: string;
}

interface Property {
  _id: string;
  name: string;
  accommodationType: string;
  primeLocation: string;
  googleMapsLocation: string;
  independent: boolean;
  type: string;
  rent: number;
  facilities: string[];
  owner?: Owner;
  images: string[];
  description: string;
  availability: boolean;
  admin_permission: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface MatchedAmenity {
  id: string;
  name: string;
  icon: string;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="w-[400px] h-[460px] rounded-xl shadow-lg p-3  overflow-hidden bg-white group">
      {/* Image Section */}
      <div className="relative overflow-hidden  rounded-lg">
        <div className="bg-black/50 w-full h-full absolute opacity-0 z-10 top-0 left-0 group-hover:opacity-100 transition-all"></div>
        <Image
          width={1000}
          height={1000}
          src={property?.images[0] ?? "/image.jpg"} // Dynamic Image
          alt={property?.name ?? "/image.jpg"}
          className="w-full h-60 object-cover group-hover:scale-105 transition-all "
        />
        <div className="w-fit absolute top-3 left-3 flex gap-3">
          {property?.featured && (
            <span className=" bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-md z-20">
              Featured
            </span>
          )}
          {property?.independent && (
            <span className=" bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-md z-20">
              Indipendent
            </span>
          )}
        </div>
        <span className="absolute bottom-1 left-3 b text-white text-lg font-semibold px-3 py-1 rounded z-20">
          ₹{property?.rent?.toString()}
          <span className="text-sm text-gray-400">/month</span>
        </span>
        <div className="absolute bottom-3 right-3 flex gap-2 z-20">
          <button className="hover:bg-yellow-500 bg-white/10 cursor-pointer transition-all text-white p-2 rounded-full">
            <BookmarkIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Details Section */}
      <div className="p-2">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-ellipsis line-clamp-1">
            {property?.name ?? ""}
          </h2>
          <span className="font-bold text-xs text-gray-500">
            {property?.type ?? ""}
          </span>
        </div>
        <p className="text-sm text-gray-500 flex items-center gap-1 mt-2">
          <MapPinIcon className="w-5 h-5 text-gray-400" />
          <span>{property?.primeLocation ?? ""}</span>
        </p>

        {/* Amenities */}
        <div className="flex flex-wrap gap-3 mt-3 h-16">
          {property?.facilities?.map((facility) => {
            const matchedAmenity: MatchedAmenity | undefined = amenities.find(
              (amenity) => amenity.id === facility.toUpperCase()
            );
            return (
              <div
                title={facility}
                key={facility}
                className=" rounded-full  py-1 text-gray-600 text-sm font-medium flex items-center gap-1 h-fit"
              >
                <Image
                  width={50}
                  height={50}
                  src={matchedAmenity?.icon || "/image.jpg"}
                  alt={matchedAmenity?.name || "/image.jpg"}
                  className="w-5 h-5"
                />
                <span className="font-semibold">
                  {matchedAmenity?.name || ""}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t pt-3 mt-3 text-gray-500">
          <div className="flex items-center gap-2">
            <Image
              height={100}
              width={100}
              src={property?.owner?.photo ?? "/image.jpg"}
              alt={property?.owner?.name ?? "/image.jpg"}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm font-medium">
              {property?.owner?.name ?? ""}
            </span>
          </div>
          <p className="flex text-xs font-bold items-center gap-1">
            Posted On{" "}
            <span className="font-normal">
              {property?.createdAt ? (
                <span>
                  {new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(property?.createdAt))}
                </span>
              ) : (
                ""
              )}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
