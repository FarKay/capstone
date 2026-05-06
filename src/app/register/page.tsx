"use client";

import Navbar from "@/components/layout/Navbar";
import RegisterForm from "@/components/register/RegisterForm";
import Image from "next/image";

export default function RegisterPage() {
  return (
    <main className="w-full bg-[#150E28] text-white">
      <div className="hidden sm:block">
        <Navbar />
      </div>

      <div className="sm:mt-[60px] flex flex-col sm:flex-row items-center">
        <Image
          src="/register.png"
          alt="register"
          width={717}
          height={717}
          className="sm:w-[717px] sm:h-[717px] hidden sm:block"
        />

        <RegisterForm />
      </div>
    </main>
  );
}
