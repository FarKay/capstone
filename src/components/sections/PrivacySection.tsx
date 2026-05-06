import CheckIcon from "@/icons/checkicon";
import Image from "next/image";
import React from "react";

export default function PrivacySection() {
  return (
    <div className="relative sm:py-[160px] sm:px-[147px] pt-[71px] pb-[10px] px-[50px] w-full flex flex-col sm:flex-row gap-[50px]">
      <div className="flex flex-col gap-[69px]">
        <div className="">
          <h2 className="text-[20px] text-center sm:text-[32px] text-white font-bold leading-[100%]">
            Privacy Policy and <br />
            <span className="text-[#D434FE]">Terms</span>
          </h2>
          <p className="text-white text-xs text-center sm:text-sm mt-4">
            Last updated on September 12, 2023
          </p>
          <p className="text-white text-xs text-center sm:text-sm mt-[28px] sm:mt-[30px] max-w-[440px] leading-[188%]">
            Below are our privacy & policy, which outline a lot of goodies. it’s
            our aim to always take of our participant
          </p>
        </div>
        <div className="border border-[#D434FE] rounded-[5px] sm:px-[72px] sm:py-[59px] py-[45px] px-[15px] max-w-[569px]">
          <p className="text-xs sm:text-sm text-white leading-[216%]">
            At getlinked tech Hackathon 1.0, we value your privacy and are
            committed to protecting your personal information. This Privacy
            Policy outlines how we collect, use, disclose, and safeguard your
            data when you participate in our tech hackathon event. By
            participating in our event, you consent to the practices described
            in this policy.
          </p>
          <h4 className="text-[13px] sm:text-base font-bold text-[#D434FE] mt-6 text-left">
            Licensing Policy
          </h4>
          <p className="text-xs sm:text-sm font-bold text-white text-left">
            Here are terms of our Standard License:
          </p>
          <ul className="mt-[18px] flex flex-col gap-[18px]">
            <li className="flex gap-3.5">
              <CheckIcon />
              <p className="text-xs leading-[176%] sm:text-sm text-white sm:leading-[216%]">
                The Standard License grants you a non-exclusive right to
                navigate and register for our event
              </p>
            </li>

            <li className="flex gap-3.5">
              <CheckIcon />
              <p className="text-xs leading-[176%] sm:text-sm text-white sm:leading-[216%]">
                You are licensed to use the item available at any free source
                sites, for your project developement
              </p>
            </li>
          </ul>
          <div className="flex justify-center mt-5">
            <button className="rounded w-[96.35px] h-[31.35px] sm:h-[53px] sm:w-[172px] text-xs sm:text-base text-white bg-linear-to-r from-[#FE34B9] to-[#903AFF]">
              Read More
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <Image
          src="/vector.png"
          alt="a shield"
          width={530}
          height={648}
          className="relative sm:absolute sm:top-20 left-0 sm:left-[840px] w-[249px] h-[311px] sm:w-[530px] sm:h-[648px]"
        />
        <Image
          src="/08 1.png"
          alt="security"
          width={559}
          height={749}
          className="relative left-0 sm:left-[840px] sm:absolute -top-56 sm:top-60 w-[262px] h-[351px] sm:w-[559px] sm:h-[749px]"
        />
      </div>
    </div>
  );
}
