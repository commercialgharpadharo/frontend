import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import PaymentPage from "@/components/SeekerPaymentButton";
import amenities from "@/utils/amenities";
import { getFeaturedRooms, getRoomDetails } from "@/utils/room";
import { getUser } from "@/utils/user";
import {
  EnvelopeIcon,
  HeartIcon,
  MapPinIcon,
  PhoneIcon,
  ReceiptRefundIcon,
  ShareIcon,
} from "@heroicons/react/20/solid";
import Image from "next/image";
import React from "react";

interface MatchedAmenity {
  id: string;
  name: string;
  icon: string;
}
const page = async ({ params }: { params: { uuid: string } }) => {
  const data = (await getRoomDetails(params)) ?? null;
  const user = (await getUser()) ?? null;
  console.log(data);

  const featuredRooms = await getFeaturedRooms("ALL");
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
          {data?.images.slice(1).map((img: string, index: number) => (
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
              {data?.facilities?.map((facility: string) => {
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
            <h2 className="text-lg font-medium">Property Owner Details</h2>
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
              <div
                className={`flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm `}
              >
                <PhoneIcon className="w-5 h-5 text-gray-500" />
                <span className={`${data.owner.phoneNumber ? "" : "blur-sm"}`}>
                  {data?.owner?.phoneNumber || "+91 9411121219"}
                </span>
              </div>
              <div
                className={`flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm `}
              >
                <EnvelopeIcon className="w-5 h-5 text-gray-500" />
                <span className={`${data.owner.phoneNumber ? "" : "blur-sm"}`}>
                  {data?.owner?.email || "contact@gharpadharo.com"}
                </span>
              </div>
              <div
                className={`flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm  `}
              >
                <MapPinIcon className="w-5 h-5 text-gray-500" />
                <span
                  className={` line-clamp-1 overflow-ellipsis w-3/4 ${
                    data.owner.phoneNumber ? "" : "blur-sm"
                  }`}
                >
                  {data?.googleMapsLocation || "https://maps.google.com"}
                </span>
              </div>
              {!data.owner.phoneNumber ? (
                <PaymentPage
                  roomId={params?.uuid}
                  seekerInfo={user}
                  propertyName={data?.name}
                />
              ) : (
                <button className="flex justify-center items-center rounded-full w-full p-4 border bg-[#1563df]  text-white text-center font-medium cursor-pointer ">
                  <ReceiptRefundIcon className="w-5 h-5 mr-2" />
                  Request a refund
                </button>
              )}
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
            ? featuredRooms.map((property: Property) => (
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
