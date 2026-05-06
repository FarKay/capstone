import { FacebookIcon } from "@/icons/facebookicon";
import { InstagramIcon } from "@/icons/instagramicon";
import { LinkedInIcon } from "@/icons/linkedinicon";
import { LocationIcon } from "@/icons/locationicon";
import { PhoneIcon } from "@/icons/phoneicon";
import { XIcon } from "@/icons/xicon";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#100B20] flex flex-col gap-[54px] items-center justify-center py-[51px] px-[80px] sm:px-[224px] sm:py-[54px] w-full">
      <div className="flex flex-col sm:grid sm:grid-cols-[1fr_auto_auto] gap-20">
        <div className="flex flex-col gap-20">
          <div className="flex flex-col">
            <h1 className="text-white text-[20px] sm:text-[30px] leading-[100%] font-bold">
              get<span className="text-[#D434FE]">linked</span>
            </h1>
            <p className="text-white text-xs sm:text-sm leading-[172%] sm:mt-1.5 mt-3">
              Getlinked Tech Hackathon is a technology innovation program
              established by a group of organizations with the aim of showcasing
              young and talented individuals in the field of technology
            </p>
          </div>
          <div className="flex items-center">
            <p className="text-xs leading-[172%] text-white">Terms of Use</p>
            <div className="w-0.5 bg-[#D434FE] h-4 mx-3"></div>
            <p className="text-xs leading-[172%] text-white">Privacy Policy</p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <h2 className="text-[#D434FE] text-sm leading-[172%] font-semibold">
            Useful Links
          </h2>
          <ul className="flex flex-col gap-3 text-white mt-1.5">
            <li className="text-xs leading-[172%]">Overview</li>
            <li className="text-xs leading-[172%]">Timeline</li>
            <li className="text-xs leading-[172%]">FAQs</li>
            <li className="text-xs leading-[172%]">Register</li>
          </ul>
          <div className="flex items-center gap-4 mt-3">
            <p className="text-xs leading-[100%] text-[#D434FE]">Follow us</p>
            <div className="flex gap-4">
              <InstagramIcon />
              <XIcon />
              <FacebookIcon />
              <LinkedInIcon />
            </div>
          </div>
        </div>

        <div className="">
          <h2 className="text-[#D434FE] text-sm leading-[172%] font-semibold">
            Contact Us
          </h2>
          <ul className="mt-[19px] flex flex-col gap-[22px]">
            <li className="flex gap-4 items-start">
              <PhoneIcon />
              <p className="text-xs leading-[100%] text-white">
                +234 6707653444
              </p>
            </li>
            <li className="flex gap-4 items-start">
              <LocationIcon />
              <p className="text-xs leading-[158%] text-white">
                27,Alara Street Yaba 100012 Lagos State
              </p>
            </li>
          </ul>
        </div>
      </div>
      <p className="text-xs leading-[100%] text-white">
        All rights reserved. © getlinked Ltd.
      </p>
    </footer>
  );
}
