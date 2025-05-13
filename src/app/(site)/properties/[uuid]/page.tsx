/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import RaiseRefund from "@/components/Buttons/RaiseRefund";
import PropertyCard from "@/components/Property/PropertyCard";
import PropertyCardSkeleton from "@/components/Property/PropertyCardSkeleton";
import SeekerPaymentRecepit from "@/components/SeekerPaymentRecepit";
import amenities from "@/utils/amenities";
import { trackPropertyView } from "@/utils/facebook";
import { getFeaturedRooms, getRoomDetails } from "@/utils/room";
import { getUser } from "@/utils/user";
import {
  EnvelopeIcon,
  HeartIcon,
  LockClosedIcon,
  MapPinIcon,
  PhoneIcon,
  ReceiptRefundIcon,
  ShareIcon,
  XMarkIcon,
} from "@heroicons/react/20/solid";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { use, useEffect, useState } from "react";

interface MatchedAmenity {
  id: string;
  name: string;
  icon: string;
}
const Page = ({ params }: { params: Promise<{ uuid: string }> }) => {
  const { uuid } = use(params);
  const [data, setData] = useState<Property | null>(null);
  const [user, setUser] = useState<any>(null);
  const [featuredRooms, setFeaturedRooms] = useState<any>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const getData = async () => {
      const roomData = await getRoomDetails({ uuid });
      const userData = await getUser();
      setData(roomData ?? null);
      setUser(userData ?? null);
      setFeaturedRooms(await getFeaturedRooms("ALL"));
    };
    getData();
  }, [uuid]);
  const nearby = JSON.parse(data?.nearbyPlaces || "[]");
  function capitalize(str = "") {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  useEffect(() => {
    if (data) {
      trackPropertyView(data);
    }
  }, [data]);

  return (
    <div className="w-screen min-h-screen pt-30 pb-10 lg:px-30 p-3 flex flex-col space-y-10">
      <Head>
        <title>{data?.name}</title>
        <meta
          name="description"
          content={`Explore ${data?.name} on Gharpadharo. View details, pricing, availability, amenities, images, and more.`}
        />
        <meta property="og:title" content={data?.name} />
        <meta
          property="og:description"
          content={`Explore ${data?.name} on Gharpadharo. View details, pricing, availability, amenities, images, and more.`}
        />
        <meta property="og:image" content={data?.images[0]} />
      </Head>
      {/* Images */}
      {showPreview && (
        <div
          className="fixed top-10 left-0 w-screen h-screen bg-black/50 flex justify-center items-center z-50 p-10"
          onClick={() => setShowPreview(false)}
        >
          <div className="bg-white rounded-lg p-4 w-full h-[90%] relative ">
            <Image
              src={previewImage || ""}
              alt="Preview"
              layout="fill"
              objectFit="cover"
              className="rounded-lg"
            />
            <XMarkIcon
              className="w-8 h-8 absolute top-2 right-2 cursor-pointer"
              onClick={() => setShowPreview(false)}
            />
          </div>
        </div>
      )}
      <div className="grid lg:grid-cols-2 gap-4 h-[500px] overflow-hidden">
        {/* Large Featured Image */}
        <div
          onClick={() => {
            setPreviewImage(data?.images[0] || "");
            setShowPreview(true);
          }}
          className="relative w-full h-full col-span-1"
        >
          <Image
            src={data?.images[0] || "/"}
            alt="Featured"
            layout="fill"
            objectFit="cover"
            className="rounded-xl w-full h-full object-cover"
            priority
          />

          {/* Buttons */}
        </div>

        {/* Dynamic Image Grid */}
        <div
          className={`grid ${
            data?.images?.length ?? 0 > 4 ? "grid-cols-2" : "grid-cols-1"
          } gap-4`}
        >
          {data?.images.slice(1).map((img: string, index: number) => (
            <div
              onClick={() => {
                setPreviewImage(data?.images[index + 1] || "");
                setShowPreview(true);
              }}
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
      <div className="flex flex-col lg:flex-row justify-between w-full">
        <div className="flex flex-col gap-5 lg:w-2/3">
          <div className="w-full bg-white shadow-md p-5 rounded-xl  flex flex-col gap-5">
            {/* Name And rent */}
            <div className="w-full flex flex-col lg:flex-row justify-between lg:items-center">
              <h1 className="lg:text-4xl text-2xl font-bold">{data?.name}</h1>
              <div className="text-xl lg:text-3xl font-semibold">
                <span>₹{data?.rent}</span>
                <span className="text-lg lg:text-2xl">/month</span>
              </div>
            </div>
            <hr />
            {/* Address and actions */}
            <div className="w-full flex flex-col lg:flex-row justify-between lg:items-center gap-3 lg:gap-0">
              <div className="flex flex-col gap-2">
                <h2>{data?.type}</h2>
                <div className="flex items-center gap-2">
                  <MapPinIcon className="w-6 h-6 text-gray-500" />
                  <p className="text-sm text-gray-500">{data?.displayName}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 ">
                <div className="group  shadow-lg hover:bg-buttons  transition-all p-2 rounded-xl">
                  <HeartIcon
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                    }}
                    className="w-5 h-5 text-gray-500 cursor-pointer group-hover:text-white transition-all"
                  />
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
          <div className="w-full bg-white shadow-md p-5 rounded-xl flex flex-col gap-3 ">
            <h2 className="text-lg font-semibold">What&apos;s nearby?</h2>
            <p className="text-sm">
              Explore nearby amenities to precisely locate your property and
              identify surrounding conveniences, providing a comprehensive
              overview of the living environment and the property&apos;s
              convenience.
            </p>
            <div className="bg-gray-100 rounded-xl p-4 mt-5">
              <div
                style={{ scrollbarWidth: "thin" }}
                className="flex gap-4 overflow-x-auto no-scrollbar"
              >
                {nearby.map((place: any) => (
                  <div
                    key={place.name}
                    className="min-w-[250px] bg-white rounded-lg border border-gray-200 px-4 py-3 flex flex-col justify-between shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Image
                        width={50}
                        height={50}
                        src={`https://img.icons8.com/fluency/24/000000/${
                          place.type === "gym" ? "dumbbell" : place.type
                        }.png`}
                        alt={place.type}
                        className="w-5 h-5"
                      />
                      <p className="text-sm font-semibold text-gray-700">
                        {capitalize(place.type)}
                      </p>
                    </div>

                    <p className="text-sm text-gray-600 leading-tight line-clamp-2">
                      {place.name}
                    </p>

                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm font-semibold text-gray-900">
                        {place.duration}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({place.distance})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* <div className="w-full bg-white shadow-md p-5 rounded-xl flex flex-col ">
            <h2 className="text-lg font-semibold">Property Details</h2>
          </div> */}
        </div>
        {/* Owner Card */}
        <div className="relative w-full lg:w-96 mt-5 lg:mt-0">
          <div className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-5  top-0">
            <h2 className="text-lg font-medium">Property Owner Details</h2>
            <div className="flex items-center gap-2">
              <Image
                src={data?.owner?.photo || "/"}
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
                <span
                  className={`${data?.owner?.phoneNumber ? "" : "blur-sm"}`}
                >
                  {data?.owner?.phoneNumber || "+91 9411121219"}
                </span>
              </div>
              <div
                className={`flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm `}
              >
                <EnvelopeIcon className="w-5 h-5 text-gray-500" />
                <span
                  className={`${data?.owner?.phoneNumber ? "" : "blur-sm"}`}
                >
                  {data?.owner?.email || "contact@gharpadharo.com"}
                </span>
              </div>
              <div
                className={`flex items-center gap-2 rounded-full w-full p-4 border border-gray-400 text-gray-800 text-sm  `}
              >
                <MapPinIcon className="w-5 h-5 text-gray-500" />
                <span
                  className={` line-clamp-1 overflow-ellipsis w-3/4 ${
                    data?.owner?.phoneNumber ? "" : "blur-sm"
                  }`}
                >
                  {data?.googleMapsLocation || "https://maps.google.com"}
                </span>
              </div>
              {data?.owner?.phoneNumber ? (
                data.payment === "COMPLETED" ? (
                  <RaiseRefund uuid={uuid} />
                ) : (
                  <button className="flex justify-center items-center rounded-full w-full p-4 border bg-[#1563df]  text-white text-center font-medium cursor-not-allowed ">
                    <ReceiptRefundIcon className="w-5 h-5 mr-2" />
                    Refund Raised
                  </button>
                )
              ) : data?.numberOfRooms === 0 || !data?.availability ? (
                <button className="flex justify-center items-center rounded-full w-full p-4  bg-red-400  text-white text-center font-medium cursor-pointer ">
                  <LockClosedIcon className="w-5 h-5 mr-2" /> Currently not
                  available
                </button>
              ) : (
                <SeekerPaymentRecepit
                  roomId={uuid}
                  seekerInfo={user}
                  propertyName={data?.name || ""}
                  ownerId={data?.owner?._id || ""}
                />
              )}
              <Link
                href={"tel:+917903269007"}
                className="flex justify-center items-center rounded-full w-full p-4  bg-buttons  text-white text-center font-medium cursor-pointer "
              >
                <PhoneIcon className="w-5 h-5 mr-2" />
                Having Any Trouble? Call Us
              </Link>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full place-items-center">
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

export default Page;
