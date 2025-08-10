"use client";

import { signOut, useSession } from "next-auth/react";
import { User } from "next-auth";
import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const { data: session } = useSession();

  const pathname = usePathname();
  const router = useRouter();

  const user: User = session?.user as User;

  return (
    <nav
      className={`text-white py-4 px-16 flex justify-between items-center
    ${pathname === "/login" || pathname === "/register" || pathname === "/verify" ? "hidden" : ""}
    ${pathname === "/" ? "bg-none" : "bg-slate-700"}
    `}
    >
      <Link
        href="#"
        className={`
        ${pathname === "/" ? "w-60 h-20" : "w-40 h-12"}
         overflow-hidden`}
      >
        <Image
          src={pathname === "/" ? "/logo.png" : "/logo-dark.png"}
          width={500}
          height={500}
          alt="feedbackme logo"
          className="w-full h-full object-cover"
        />
      </Link>

      <section className="space-x-6">
        {session ? (
          <>
            <span
              className={`${pathname === "/" ? "text-slate-700 font-medium" : "text-cyan-200"}`}
            >
              Welcome, {user.username || user.email}
            </span>

            <Button
              variant={"default"}
              onClick={() => signOut().then(() => router.replace("/login"))}
              className="cursor-pointer w-full md:w-auto"
            >
              Logout
            </Button>
          </>
        ) : (
          <Link href="/login">
            <Button
              variant={"default"}
              className="cursor-pointer w-full md:w-auto"
            >
              Login
            </Button>
          </Link>
        )}
      </section>
    </nav>
  );
};

export default Navbar;
