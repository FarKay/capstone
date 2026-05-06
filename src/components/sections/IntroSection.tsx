import Image from "next/image";
import React from "react";

export default function IntroSection() {
  return (
    <div className="relative w-full flex flex-col sm:flex-row items-center gap-[109px] pt-[62px] pb-[30px] pl-[50px] pr-[50px] sm:pl-[256px] sm:pr-[169px] sm:pb-[100px]">
      <Image
        src="/The big idea.png"
        alt="the-big-idea-image"
        width={490}
        height={477}
        className="sm:w-[490px] sm:h-[477px] w-[264px] h-[257px]"
      />
      <Image
        src="/spiralarrow.png"
        alt="a spiral arrow"
        width={490}
        height={477}
        className="sm:w-[49.43px] sm:h-[57.97px] w-[19.46px] h-[22.82px] absolute left-[197px] top-[347px] sm:top-[490px] sm:left-[713px] rotate-290"
      />

      <div className="">
        <h2 className="font-bold text-[20px] sm:text-[32px] leading-[133%] sm:leading-[108%] mb-4 text-center sm:text-start font-clash">
          Introduction to getlinked <br />
          <span className="text-[#D434FE]">tech Hackathon 1.0</span>
        </h2>
        <p className="text-[13px] sm:text-sm text-center sm:text-start">
          Our tech hackathon is a melting pot of visionaries, and its purpose is
          as clear as day: to shape the future. Whether you're a coding genius,
          a design maverick, or a concept wizard, you'll have the chance to
          transform your ideas into reality. Solving real-world problems,
          pushing the boundaries of technology, and creating solutions that can
          change the world, that's what we're all about!
        </p>
      </div>
    </div>
  );
}
