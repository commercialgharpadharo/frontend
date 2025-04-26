"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import PropertyCard from "../Property/PropertyCard";
import PropertyCardSkeleton from "../Property/PropertyCardSkeleton";
import dynamic from "next/dynamic";
import Image from "next/image";
const Slider = dynamic(() => import("react-slick"), { ssr: false });

export default function PropertiesPage() {
  const [roomType, setRoomType] = useState("All");
  const [properties, setProperties] = useState<Property[] | null>(null);
  const settings = {
    style: { margin: "10px 10px" },
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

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
    <div className="flex flex-col p-3 lg:p-36 w-screen min-h-screen pt-20">
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">
        <div className="flex flex-col">
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral z-10 lg:leading-14">
            Discover Latest <br />
            Properties
          </h2>
          <div className="bg-buttons w-36 h-[2.5px] z-0 mt-2"></div>
        </div>

        {/* Filter Form */}
        <form className="flex space-x-3">
          {["All", "1RK", "1BHK", "2BHK"].map((type) => (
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
      <div className="hidden lg:grid grid-cols-3 gap-4 mt-5 place-items-center">
        {properties ? (
          properties.length > 0 ? (
            properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-[50vh] col-span-3 gap-5 ">
              <Image
                src="/assets/illustraion/home-search.svg"
                alt="No properties found"
                width={250}
                height={250}
              />
              <h2 className="text-lg font-bold">Oops No Properties Found</h2>
              <p className="text-lg text-center text-gray-600">
                Currently there are no properties available in{" "}
                <span className="font-bold">{roomType}</span> category. Try
                searching with different filters.
              </p>
            </div>
          )
        ) : (
          Array.from({ length: 3 }).map((_, i) => (
            <PropertyCardSkeleton key={i} />
          ))
        )}
      </div>
      <div className="mt-5 lg:hidden">
        {properties && properties.length === 0 && (
          <div className="flex flex-col items-center justify-center w-full h-[50vh] col-span-3 gap-5 ">
            <Image
              src="/assets/illustraion/home-search.svg"
              alt="No properties found"
              width={250}
              height={250}
            />
            <h2 className="text-lg font-bold">Oops No Properties Found</h2>
            <p className="text-lg text-center text-gray-600">
              Currently there are no properties available in{" "}
              <span className="font-bold">{roomType}</span> category. Try
              searching with different filters.
            </p>
          </div>
        )}
        <Slider {...settings}>
          {properties ? (
            properties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))
          ) : (
            Array.from({ length: 3 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))
          )}
        </Slider>
      </div>
    </div>
  );
}
