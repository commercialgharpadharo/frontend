import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PropertiesPage from "@/components/Section/FeaturedProperties";
import amenities from "@/utils/amenities";
import { getFeaturedRooms } from "@/utils/room";
import {
  CreditCardIcon,
  EnvelopeIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  ShareIcon,
} from "@heroicons/react/20/solid";
import Image from "next/image";
import React from "react";

interface MatchedAmenity {
  id: string;
  name: string;
  icon: string;
}
const page = async () => {
  const data = {
    _id: { $oid: "67e915fd6c588df661009c87" },
    name: "New 1BHK Builder Floor",
    accommodationType: "PG",
    primeLocation: "Mohabbewala",
    googleMapsLocation:
      "https://www.google.com/maps?q=30.267107430526544,77.98878199923492",
    independent: true,
    type: "1BHK",
    rent: "4000",
    facilities: ["PARKING", "AC", "WIFI", "BED", "SECURITY"],
    owner: {
      _id: "67e2422595ff2111d7029e59",
      name: "Saurav Paintola",
      photo:
        "https://lh3.googleusercontent.com/a/ACg8ocKR9pGM2KeBKNtTmw5lioduqio8XzSmuljl6JLZdwWt3VO0oQ=s96-c",
    },
    images: [
      "https://res.cloudinary.com/dbl1mrl3k/image/upload/v1743328764/bzcsdvtprg90mqku4klb.jpg",
      "https://res.cloudinary.com/dbl1mrl3k/image/upload/v1743328767/f9fjqh8ovhfrfkc2rbue.png",
      "https://res.cloudinary.com/dbl1mrl3k/image/upload/v1743328768/zlgk0krkyrdwbthi8ccy.jpg",
    ],
    description:
      "Find your ideal living space that blends comfort, convenience, and modern amenities. Whether you're searching for a PG, hostel, flat, or shared accommodation, this property is designed to cater to all your needs. Located in a prime area, it offers easy access to public transportation, shopping centers, educational institutions, hospitals, and entertainment hubs, making daily life hassle-free. Each unit is well-maintained and thoughtfully designed to provide a peaceful and secure environment, perfect for students, working professionals, and families alike. The property boasts essential facilities such as high-speed internet, 24/7 security, housekeeping, and power backup to ensure a smooth and comfortable stay. Additional perks may include furnished rooms, a common lounge, laundry services, parking space, and recreational areas. With a strong focus on safety and convenience, this living space offers everything you need to feel at home. Whether you're looking for an independent lifestyle or a vibrant community, this property provides the perfect balance of privacy and social engagement. Don't miss out on a place where comfort meets affordability—your next home is waiting for you!",
    isAvaliableFor: "MALE",
    availability: true,
    admin_permission: false,
    featured: false,
    slug: "477805fc-65f8-45b5-82c7-99eec514420c",
    numberOfRooms: { $numberInt: "74" },
    createdAt: { $date: { $numberLong: "1743328765440" } },
    updatedAt: { $date: { $numberLong: "1743328765440" } },
    __v: { $numberInt: "0" },
  };

  const featuredRooms = await getFeaturedRooms("ALL");
  console.log('featuredRooms', featuredRooms);
  return (
    <div className="w-screen min-h-screen pt-30 pb-10 px-30 flex flex-col space-y-10">
      {/* Images */}
      <div className="grid grid-cols-2 gap-4 h-[500px]">
        {/* Large Featured Image */}
        <div className="relative col-span-1">
          <Image
            src={data?.images[0]}
            alt="Featured"
            width={1000}
            height={1000}
            className="rounded-xl w-full h-full object-cover"
            priority
          />
          {/* Buttons */}
        </div>

        {/* Dynamic Image Grid */}
        <div
          className={`grid ${
            data?.images.length > 4 ? "grid-cols-2" : "grid-cols-1"
          } gap-4`}
        >
          {data?.images.slice(1).map((img, index) => (
            <div
              key={index}
              className="relative w-full h-full rounded-xl overflow-hidden"
            >
              <Image
                src={img}
                alt={`Gallery ${index + 1}`}
                layout="fill"
                objectFit="cover"
                className="rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between w-full">
        <div className="flex flex-col gap-5 w-2/3">
          <div className="w-full bg-white shadow-md p-5 rounded-xl  flex flex-col gap-5">
            {/* Name And rent */}
            <div className="w-full flex justify-between items-center">
              <h1 className="text-4xl font-bold">{data?.name}</h1>
              <div className="text-3xl font-semibold">
                <span>₹{data?.rent}</span>
                <span className="text-2xl">/month</span>
              </div>
            </div>
            <hr />
            {/* Address and actions */}
            <div className="w-full flex justify-between items-center">
              <div className="flex flex-col gap-2">
                <h2>{data.type}</h2>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="w-6 h-6 text-gray-500" />
                  <p className="text-sm text-gray-500">{data?.primeLocation}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 ">
                <div className="group  shadow-lg hover:bg-buttons  transition-all p-2 rounded-xl">
                  <HeartIcon className="w-5 h-5 text-gray-500 cursor-pointer group-hover:text-white transition-all" />
                </div>
                <div className="group  shadow-lg hover:bg-buttons  transition-all p-2 rounded-xl">
                  <ShareIcon className="w-5 h-5 text-gray-500 cursor-pointer group-hover:text-white transition-all" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold">Description</h2>
              <p className="text-sm text-gray-500">{data?.description}</p>
            </div>
          </div>
          <div className="w-full bg-white shadow-md p-5 rounded-xl flex flex-col ">
            <h2 className="text-lg font-semibold">Amenities and features</h2>
            <div className="flex flex-wrap gap-10 mt-3 h-16">
              {data?.facilities?.map((facility) => {
                const matchedAmenity: MatchedAmenity | undefined =
                  amenities.find(
                    (amenity) => amenity.id === facility.toUpperCase()
                  );
                return (
                  <div
                    title={matchedAmenity?.name}
                    key={facility}
                    className=" rounded-full  py-1 text-gray-600 text-sm font-medium flex items-center gap-2 h-fit"
                  >
                    <div className="shadow-lg p-3 rounded-lg">
                      <Image
                        width={50}
                        height={50}
                        src={matchedAmenity?.icon || "/image.jpg"}
                        alt={matchedAmenity?.name || "/image.jpg"}
                        className="w-5 h-5"
                      />
                    </div>
                    <span className="font-semibold">
                      {matchedAmenity?.name || ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="w-full bg-white shadow-md p-5 rounded-xl flex flex-col ">
            <h2 className="text-lg font-semibold">What&apos;s nearby?</h2>
            <p className="text-sm">
              Explore nearby amenities to precisely locate your property and
              identify surrounding conveniences, providing a comprehensive
              overview of the living environment and the property&apos;s
              convenience.
            </p>
            <div></div>
          </div>
          <div className="w-full bg-white shadow-md p-5 rounded-xl flex flex-col ">
            <h2 className="text-lg font-semibold">Property Details</h2>
          </div>
        </div>
        {/* Owner Card */}
        <div className="relative w-96">
          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-5  top-0">
            <h2 className="text-lg font-medium">Owner Details</h2>
            <div className="flex items-center gap-2">
              <Image
                src={data?.owner?.photo}
                alt="Owner"
                width={1000}
                height={1000}
                className="w-20 h-20 rounded-full object-cover"
              />
              <div>
                <h3 className="text-md font-medium">{data?.owner?.name}</h3>
                <p className="text-sm text-gray-400">{data?.primeLocation}</p>
              </div>
            </div>
            <div id="details" className=" flex flex-col gap-5">
              <div className="flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm">
                <PhoneIcon className="w-5 h-5 text-gray-500" />
                {data?.phoneNumber || "+91 9411121219"}
              </div>
              <div className="flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm">
                <EnvelopeIcon className="w-5 h-5 text-gray-500" />
                {data?.email || "contact@gharpadharo.com"}
              </div>
              <div className="flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm ">
                <MapPinIcon className="w-5 h-5 text-gray-500" />
                <span className=" line-clamp-1 overflow-ellipsis w-3/4">
                  {data?.googleMapsLocation || "https://maps.google.com"}
                </span>
              </div>
              <button className="flex justify-center items-center rounded-full w-full p-4 border bg-[#1563df]  text-white text-center font-medium cursor-pointer ">
                <CreditCardIcon className="w-5 h-5 mr-2" />
                Get Owner Details
              </button>
              <button className="flex justify-center items-center rounded-full w-full p-4  bg-buttons  text-white text-center font-medium cursor-pointer ">
                <PhoneIcon className="w-5 h-5 mr-2" />
                Having Any Trouble? Call Us
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 mt-10">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-bold">Featured Properties</h2>
          <p className="text-sm">
            Explore all the different types of properties so you can choose the
            best option for you.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 w-full place-items-center">
          {featuredRooms
            ? featuredRooms.map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))
            : Array.from({ length: 3 }).map((_, index) => (
                <PropertyCardSkeleton key={index} />
              ))}
        </div>
      </div>
    </div>
  );
};

export default page;
