"use client"; // Ensure it's a client component
import { StarIcon } from "@heroicons/react/20/solid";
import React, { FC } from "react";

import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const Testimonials = () => {
  const testimonials = [
    {
      name: "John Smith",
      role: "seeker",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, quae.",
      image:
        "https://lh3.googleusercontent.com/a/ACg8ocKR9pGM2KeBKNtTmw5lioduqio8XzSmuljl6JLZdwWt3VO0oQ=s96-c",
    },
    {
      name: "Jane Doe",
      role: "owner",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, quae.",
      image:
        "https://lh3.googleusercontent.com/a/ACg8ocKR9pGM2KeBKNtTmw5lioduqio8XzSmuljl6JLZdwWt3VO0oQ=s96-c",
    },
    {
      name: "Bob Johnson",
      role: "owner",
      review:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, quae.",
      image:
        "https://lh3.googleusercontent.com/a/ACg8ocKR9pGM2KeBKNtTmw5lioduqio8XzSmuljl6JLZdwWt3VO0oQ=s96-c",
    },
  ];

  const settings = {
    style: { margin: "10px 10px" },
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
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

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <h3 className="text-sm text-primary font-medium">OUR TESTIMONIALS</h3>
      <h1 className="text-4xl font-bold">What People Say</h1>
      <p className="text-center max-w-2xl text-gray-600">
        Our seasoned team excels in real estate with years of successful market
        navigation, offering informed decisions and optimal results.
      </p>
      <div className="w-full max-w-7xl">
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonials;

interface TestimonialProps {
  image: string;
  name: string;
  role: string;
  review: string;
}

const TestimonialCard: FC<TestimonialProps> = ({
  image,
  name,
  role,
  review,
}) => {
  return (
    <div className="px-4 w-full">
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 w-full text-center mb-10 ">
        <div className="text-blue-600 text-4xl mb-4">&#8220;</div>
        <p className="text-gray-700 text-lg leading-relaxed">{review}</p>
        <div className="flex items-center justify-center mt-6">
          <Image
            width={50}
            height={50}
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="ml-4">
            <p className="text-lg font-semibold">{name}</p>
            <p className="text-sm text-gray-500">{role}</p>
            <div className="flex mt-1 text-yellow-500">
              {[...Array(5)].map((_, index) => (
                <StarIcon
                  key={index}
                  className="w-4 h-4"
                  fill="currentColor"
                  stroke="none"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
