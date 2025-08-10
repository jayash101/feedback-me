"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const AuthHome = () => {
  const pathname = usePathname();

  return (
    <section className="min-h-screen flex flex-col justify-center px-40 bg-gradient-to-br from-gray-400 to-slate-600 dark:bg-slate-800">
      <Link className="w-90 h-30 overflow-hidden" href={pathname}>
        <Image
          src={"/logo-dark.png"}
          alt="feedbackme logo"
          width={500}
          height={500}
          className="h-full w-full object-cover"
        />
      </Link>

      <p className="text-xl font-semibold">
        Share your secrets without exposing yourself!
      </p>
    </section>
  );
};

export default AuthHome;
