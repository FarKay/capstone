import Image from "next/image";
import React from "react";

export default function RulesSection() {
  return (
    <div className="w-full flex flex-col-reverse sm:flex-row items-center gap-[48px] pt-0 pb-10 px-[60px] sm:pt-[62px] sm:pl-[256px] sm:pr-[169px]">
      <div className="">
        <h2 className="font-bold text-[20px] sm:text-[32px] leading-[133%] sm:leading-[108%] mb-4 text-center sm:text-left">
          Rules and <br />
          <span className="text-[#D434FE]">Guidelines</span>
        </h2>
        <p className="text-[13px] sm:text-sm text-center sm:text-left">
          Our tech hackathon is a melting pot of visionaries, and its purpose is
          as clear as day: to shape the future. Whether you're a coding genius,
          a design maverick, or a concept wizard, you'll have the chance to
          transform your ideas into reality. Solving real-world problems,
          pushing the boundaries of technology, and creating solutions that can
          change the world, that's what we're all about!
        </p>
      </div>

      <Image
        src="/rules and guidelines.png"
        alt="rules and guidleines"
        width={664}
        height={664}
        className="w-[294px] h-[382px] sm:w-[664px] sm:h-[664px]"
      />
    </div>
  );
}
