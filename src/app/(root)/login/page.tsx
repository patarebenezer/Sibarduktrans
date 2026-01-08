"use client";

import LoginForm from "@/app/(root)/login/components/form";
import Image from "next/image";

export default function Login() {
  return (
    <div className="flex ">
      <div className="hidden md:flex flex-col w-1/3 bg-white items-center justify-center">
        <Image
          src="/images/loginsection.svg"
          alt="Logo"
          width={100}
          height={100}
          className="h-full w-full"
        />
      </div>

      <div className="flex w-full md:w-2/3 items-center justify-center bg-white">
        <div className="w-full max-w-xl p-8">
          <h2 className="text-4xl font-bold mb-4 text-gray-800">
            Selamat Datang
          </h2>
          <p className="text-gray-600 mb-8 text-lg">Masuk ke akun anda.</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
