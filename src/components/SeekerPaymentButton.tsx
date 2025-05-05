/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import Script from "next/script";
import api from "@/utils/axiosInstace";
// import { useRouter } from "next/navigation";
import { CreditCardIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

declare global {
  interface Window {
    Razorpay: any;
  }
}
const PaymentPage = ({
  seekerInfo,
  roomId,
  propertyName,
  ownerId,
  price,
}: {
  seekerInfo: {
    name: string;
    email: string;
    phone: string;
  };
  ownerId: string;
  roomId: string;
  propertyName: string;
  price: number;
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  //   const router = useRouter();
  const router = useRouter();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const response = await api.post("/payment/create-room-order", {
        amount: price,
        room: roomId,
        ownerId: ownerId,
      });
      if (response.status === 401) {
        toast.error("Session expired, please login again");
        return;
      }
      const data = response.data;
      console.log("order id" + { ...data });

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_ID,
        amount: price * 100 * 0.18 * 0.2, // Razorpay expects amount in paise
        currency: "INR",
        name: "GharPadharo",
        description: `Payment for ${propertyName}`,
        order_id: data.id,
        notes: {
          base_price: (price * 100) / 1.18,
          gst: (price * 18) / 100,
          service_charge: "20",
        },
        handler: async function (response: any) {
          console.log(response);
          try {
            const verifyResponse = await api.post(
              "/payment/verify-room-order",
              {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                roomId,
              }
            );

            if (verifyResponse.status === 200) {
              console.log("Payment Verified", response);
              router.refresh();
            } else {
              console.log("Payment Verification Failed", response);
            }
          } catch (error) {
            console.error("Payment Verification Error:", error);
          }
        },
        prefill: {
          name: seekerInfo.name,
          email: seekerInfo.email,
          contact: seekerInfo.phone,
        },
        theme: {
          color: "#1563df",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error("Payment Failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={` w-full rounded-2xl font-bold mt-10 text-center`}>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <button
        className="flex justify-center items-center rounded-full w-full p-4 border bg-[#1563df] text-white text-center font-medium cursor-pointer"
        disabled={isProcessing}
        onClick={handlePayment}
      >
        <CreditCardIcon
          className={`w-5 h-5 mr-2 ${
            isProcessing ? "animate-spin" : "animate-none"
          }`}
        />
        {isProcessing ? "Processing..." : `Get Owner Details`}
      </button>
    </div>
  );
};

export default PaymentPage;
