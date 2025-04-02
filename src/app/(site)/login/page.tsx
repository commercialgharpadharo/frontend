"use client";
import { useEffect } from "react";
import { useLogin } from "@/context/LoginContext";
import { useRouter, useSearchParams } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/";

  const { setIsLoginOpen } = useLogin();

  useEffect(() => {
    setIsLoginOpen(true);
    router.push(redirectUrl);
  }, [setIsLoginOpen, router, redirectUrl]);

  return null; // Avoid rendering anything
};

export default Page;
