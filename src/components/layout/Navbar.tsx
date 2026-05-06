"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { MenuIcon } from "@/icons/MenuIcon";
import MobileMenu from "./MobileMenu";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isRegisterActive = pathname === "/register";

  const navLinks = [
    { name: "Timeline", href: "/timeline" },
    { name: "Overview", href: "/overview" },
    { name: "FAQs", href: "/faqs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <div className="flex justify-between items-center px-5 py-5 sm:px-32 sm:pt-[63px] sm:pb-[25px]">
        <Link
          href="/"
          className="text-xl sm:text-4xl font-bold no-underline text-white font-clash"
        >
          get<span className="text-[#d434fe]">linked</span>
        </Link>
        <div className="hidden sm:flex items-center gap-20">
          <ul className="flex items-center gap-14">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`${
                      isActive
                        ? "bg-gradient-to-r from-[#903AFF] to-[#FF26B9] bg-clip-text text-transparent"
                        : "text-white hover:text-[#D434FE]"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href="/register">
            {isRegisterActive ? (
              <div className="p-[2px] rounded bg-gradient-to-b from-[#9A39FF] to-[#FF29B9]">
                <span className="block px-6 py-3 rounded bg-[#150E28] text-white">
                  Register
                </span>
              </div>
            ) : (
              <span className="px-6 py-3 rounded text-white bg-gradient-to-r from-[#FE34B9] to-[#903AFF]">
                Register
              </span>
            )}
          </Link>
        </div>

        <button className="sm:hidden" onClick={() => setIsOpen(true)}>
          <MenuIcon />
        </button>
      </div>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
