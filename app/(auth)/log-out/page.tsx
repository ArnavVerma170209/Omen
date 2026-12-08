"use client";

import { useEffect } from "react";
import { useClerk } from "@clerk/nextjs";
import { Loader } from "lucide-react";

export default function LogoutPage() {
  const { signOut } = useClerk();

  useEffect(() => {
    signOut({ redirectUrl: "/" });
  }, [signOut]);

  return <div className="h-screen w-screen flex justify-center items-center">
    <Loader className="animate-spin duration-500" size={12} /> 
  </div>;
}