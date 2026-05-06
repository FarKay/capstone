import QuestionMarkIcon from "@/icons/questionmark";
import Image from "next/image";
import React from "react";

export default function FAQSection() {
  return (
    <div className="relative w-full flex flex-col sm:flex-row items-center sm:pl-[215px] sm:pr-[119px] sm:pt-[100px] pb-[50px] px-[45px] pt-[60px]">
      <div className="mt-0 sm:mt-[40px]">
        <h2 className="font-bold text-[20px] sm:text-left text-center sm:text-[32px] leading-[133%] sm:leading-[108%] text-white">
          Frequently Asked <br />
          <span className="text-[#D434FE]">Question</span>
        </h2>
        <p className="mt-4 text-xs sm:text-sm text-white text-center sm:text-center leading-[133%]">
          We got answers to the questions that you might want to ask about{" "}
          <span className="font-bold">getlinked Hackathon 1.0</span>
        </p>

        <ul className="mt-[50px] sm:mt-[62px] flex flex-col gap-[25px] text-sm">
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>Can I work on a project I started before the hackathon?</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>What happens if I need help during the hackathon?</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>What happens if I don't have an idea for a project?</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>Can I join a team or do I have to come with one?</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>What happens after the hackathon ends</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
          <li className="flex items-center justify-between border-b-[#D434FE] border-b pb-4">
            <p>Can I work on a project I started before the hackathon?</p>
            <div className="w-3 h-7 text-[#D434FE] text-xl">+</div>
          </li>
        </ul>
      </div>
      <div className="mt-[60px] sm:mt-0 relative sm:h-[700px] sm:w-[700px] w-[327px] h-[327px]">
        <Image src="/faq.png" alt="faq" fill className="object contain" />
      </div>
      <div className="absolute left-[77px] top-[730px] sm:left-[832px] sm:top-[70px]">
        <QuestionMarkIcon className="text-[#A866FD] w-[50px] h-[32px] sm:w-[114px] sm:h-[71px]" />
      </div>
      <div className="absolute left-[141px] top-[699px] sm:left-[990px] sm:top-[40px]">
        <QuestionMarkIcon className="text-[#D434FE] w-[50px] h-[32px] sm:w-[114px] sm:h-[71px]" />
      </div>
      <div className="absolute left-[219px] top-[730px] sm:left-[1144px] sm:top-[70px]">
        <QuestionMarkIcon className="text-[#A866FD] w-[50px] h-[32px] sm:w-[114px] sm:h-[71px]" />
      </div>
    </div>
  );
}
