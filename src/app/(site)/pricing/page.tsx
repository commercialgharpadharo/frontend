/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import ConfettiBoom from "@/components/Confetti";
import { PricingCard } from "@/components/PricingCards";
import api from "@/utils/axiosInstace";
import React, { use, useEffect, useState } from "react";

const Page = ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const [userDetails, setUserDetails] = useState<user | null>(null);
  const getUser = async () => {
    try {
      const { data } = await api.get("/user/get-user-info", {
        withCredentials: true,
      });
      setUserDetails(data);
      return data;
    } catch (error) {
      return null;
    }
  };
  const { status } = use(searchParams);

  useEffect(() => {
    getUser();
  },[]);
  console.log(status);
  if (status === "success") {
    // Handle successful payment
    console.log("Payment was successful!");
    // You can trigger database updates or show success messages
  }

  const planLevels: Record<string, number> = {
    FREE: 0,
    PRO: 1,
    PREMIUM: 2,
  };

  const plans = [
    {
      name: "FREE",
      price: 0,
      validity: 90,
      numberOfRooms: 1,
      features: [
        { name: "Account creation", available: true },
        { name: "1 room free listing", available: true },
        { name: "90 days validity", available: true },
        { name: "Verified Owner Badge", available: false },
        { name: "Multiple address", available: false },
        { name: "Top position in search list", available: false }, // From Pro
        { name: "Priority Support", available: false },
        { name: "Commission-Free Payments", available: false },
        { name: "Early Access to New Features", available: false },
      ],
      popular: false,
      className: "bg-white text-black scale",
      buttonClass: "bg-blue-400 text-white",
    },
    {
      name: "PRO",
      price: 499,
      validity: 180,
      numberOfRooms: 10,

      features: [
        { name: "Account creation", available: true },
        { name: "10 room free listing", available: true },
        { name: "180 days validity", available: true },
        { name: "Verified Owner Badge", available: true },
        { name: "Single address", available: true }, // From Premium
        { name: "Top position in search list for 6 days", available: true },
        { name: "Priority Support", available: true },
        { name: "Commission-Free Payments", available: true },
        { name: "Early Access to New Features", available: false },
      ],
      popular: true,
      className: "bg-blue-400 text-white",
      buttonClass: "bg-white text-black",
    },
    {
      name: "PREMIUM",
      price: 999,
      validity: 180,
      numberOfRooms: "999",
      features: [
        { name: "Account creation", available: true },
        { name: "Unlimited listing", available: true },
        { name: "180 days validity", available: true },
        { name: "Verified Owner Badge", available: true },
        { name: "Multiple address", available: true },
        { name: "Top position in search list for 10 days", available: true },
        { name: "Priority Support", available: true },
        { name: "Commission-Free Payments", available: true },
        { name: "Early Access to New Features", available: true },
      ],
      popular: false,
      className: "bg-white text-black",
      buttonClass: "bg-blue-400 text-white",
    },
  ];

  const currentUserPlan = userDetails ? userDetails.planType : null;

  return (
    <div className="p-20 py-32 flex flex-col justify-center items-center w-full min-h-screen gap-5 relative">
      {status && <ConfettiBoom />}
      <h1 className="font-bold text-5xl text-center">
        We&apos;ve got a pricing plan <br /> that&apos;s perfect for you
      </h1>
      <p className="text-center font-medium text-gray-400">
        Cost-Effective, Full Service, Fully Secure
      </p>
      {currentUserPlan ? (
        <div className="text-center mt-5">
          <span className="text-lg font-semibold">
            {userDetails?.userType === "owner"
              ? `You are currently on the ${currentUserPlan} plan.`
              : "This pricing information is for owners only."}
          </span>
        </div>
      ) : (
        <div className="text-center mt-5">
          <span className="text-lg font-semibold">
            This pricing information is for owners only.
          </span>
        </div>
      )}
      <div className="grid grid-cols-3 gap-10 mt-20">
        {plans.map((plan) => {
          const isCurrentPlan = currentUserPlan === plan.name;
          const userPlanLevel = currentUserPlan
            ? planLevels[currentUserPlan]
            : -1;
          const thisPlanLevel = planLevels[plan.name];
          const isDowngrade = userPlanLevel > thisPlanLevel;

          return (
            <PricingCard
              expiryDays={plan.validity}
              userDetails={userDetails}
              key={plan.name}
              {...plan}
              inUse={isCurrentPlan}
              canDowngrade={!isDowngrade}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Page;

// export const PricingCard = ({
//   name,
//   price,
//   features,
//   popular,
//   className,
//   buttonClass,
//   inUse,
//   userDetails,
//   expiryDays,
// }: {
//   name: string;
//   price: number;
//   features: { name: string; available: boolean }[];
//   popular: boolean;
//   className: string;
//   buttonClass: string;
//   inUse: boolean;
//   expiryDays: number;
//   userDetails: {
//     name: string;
//     email: string;
//     phone: string;
//   };
// }) => {
//   return (
//     <div
//       className={`p-10 rounded-3xl shadow-xl flex flex-col gap-3 static  ${className}`}
//     >
//       {popular && (
//         <div className="absolute top-5 right-5 p-2 px-5 bg-white text-sm font-semibold rounded-full text-blue-400">
//           <span>Popular</span>
//         </div>
//       )}
//       <h2 className="text-xl font-bold">{name}</h2>
//       <div className="flex items-end">
//         <span className="text-4xl font-bold">
//           {price === 0 ? "Free" : `₹${price}`}
//         </span>
//         {price !== 0 && <span className="text-xl opacity-50">/month</span>}
//       </div>
//       <p className="text-sm">
//         The perfect way to get started to and get used to our platform.
//       </p>
//       <hr className="opacity-70" />
//       <div className="flex flex-col gap-3">
//         {features.map((item, index) => (
//           <div
//             key={index}
//             className={`flex items-center gap-2 ${
//               !item.available ? "line-through" : ""
//             }`}
//           >
//             <CheckIcon className="w-5" />
//             <span>{item.name}</span>
//           </div>
//         ))}
//       </div>
//       <PaymentButton
//         expiryDays={expiryDays}
//         userInfo={userDetails}
//         name={name}
//         className={buttonClass}
//         amount={price}
//         inUse={inUse}
//       />
//     </div>
//   );
// };
