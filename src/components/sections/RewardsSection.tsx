import Image from "next/image";
import React from "react";

export default function RewardsSection() {
  return (
    <div className="w-full sm:pl-[124px] sm:pr-[154px] sm:py-[100px] pt-[70px] px-20">
      <div className="flex flex-col gap-[37px]">
        <div className="flex flex-col sm:ml-auto sm:mr-[200px]">
          <h2 className="font-bold text-[20px] sm:text-[32px] leading-[100%] text-white mb-1 sm:mb-4 text-center sm:text-left">
            Prizes and <br />
            <span className="text-[#D434FE]">Rewards</span>
          </h2>
          <p className="text-white sm:text-sm text-xs text-center leading-[171%] mb-8">
            Highlight of the prizes and rewards for winners and for participants
          </p>
        </div>
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-[321px] h-[282px] sm:w-[548px] sm:h-[483px]">
            <Image
              src="/cup.png"
              alt="a trophy"
              fill
              className="object contain"
            />
          </div>
          <div className="relative w-[294.01px] h-[209.73px] sm:w-[692px] sm:h-[494px]">
            <Image
              src="/Rewards.png"
              alt="rewards"
              fill
              className="object contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
