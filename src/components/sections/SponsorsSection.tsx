import Image from "next/image";
import React from "react";

export default function SponsorsSection() {
  return (
    <div className="w-full mx-auto flex flex-col justify-center items-center py-[100px] px-[50px]">
      <h2 className="text-[20px] text-center sm:text-[32px] font-bold text-white">
        Partners and Sponsors
      </h2>
      <p className="text-white sm:text-sm text-xs mt-0.5 text-center sm:mt-5">
        Getlinked Hackathon 1.0 is honored to have the following major companies
        as its partners and sponsors
      </p>

      <div className="mt-10 sm:mt-[64px] border border-[#D434FE] py-[38px] px-[46px] sm:py-[144px] sm:px-[179px] flex items-center justify-center w-[333px] h-[148.59px] sm:w-[1225px] sm:h-[560px]">
        <div className="relative w-[240.5px] h-[72.17px] sm:w-[898.34px] sm:h-[272px]">
          <Image
            src="/Partner and Sponsors.png"
            alt="partners and sponsors"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
