import Image from "next/image";
import React from "react";

export default function CriterionSection() {
  return (
    <div className="w-full flex flex-col sm:flex-row items-center gap-[48px] px-[60px] py-[62px] sm:pl-[256px] sm:pr-[169px]">
      <Image
        src="/key attributes.png"
        alt="rules and guidleines"
        width={710}
        height={587}
        className="sm:w-[710px] sm:h-[587px] w-[332px] h-[275px]"
      />

      <div className="">
        <h2 className="font-bold text-[20px] sm:text-[32px] leading-[133%] sm:leading-[108%] mb-4 text-center sm:text-left">
          Judging criteria <br />
          <span className="text-[#D434FE]">Key attributes</span>
        </h2>
        <ul className="flex flex-col gap-[22px]">
          <li className="text-center text-[13px] sm:text-[16px] sm:text-left">
            <span className="text-[#FF26B9] font-bold leading-[174%]">
              Innovation and Creativity:
            </span>{" "}
            Evaluate the uniqueness and creativity of the solution. Consider
            whether it addresses a real-world problem in a novel way or
            introduces innovative features.
          </li>
          <li className="text-center text-[13px] sm:text-[16px] sm:text-left">
            <span className="text-[#FF26B9] font-bold leading-[174%]">
              Functionality:
            </span>{" "}
            Assess how well the solution works. Does it perform its intended
            functions effectively and without major issues? Judges would
            consider the completeness and robustness of the solution.
          </li>
          <li className="text-center text-[13px] sm:text-[16px] sm:text-left">
            <span className="text-[#FF26B9] font-bold leading-[174%]">
              Impact and Relevance:
            </span>{" "}
            Determine the potential impact of the solution in the real world.
            Does it address a significant problem, and is it relevant to the
            target audience? Judges would assess the potential social, economic,
            or environmental benefits.
          </li>
          <li className="text-center text-[13px] sm:text-[16px] sm:text-left">
            <span className="text-[#FF26B9] font-bold leading-[174%]">
              Technical Complexity:
            </span>{" "}
            Evaluate the technical sophistication of the solution. Judges would
            consider the complexity of the code, the use of advanced
            technologies or algorithms, and the scalability of the solution.
          </li>
          <li className="text-center text-[13px] sm:text-[16px] sm:text-left">
            <span className="text-[#FF26B9] font-bold leading-[174%]">
              Adherence to Hackathon Rules:
            </span>{" "}
            Judges will Ensure that the team adhered to the rules and guidelines
            of the hackathon, including deadlines, use of specific technologies
            or APIs, and any other competition-specific requirements.
          </li>
        </ul>
        <div className="flex items-center justify-center">
          <button className="sm:mt-[55px] mt-[40px] rounded w-[96.35px] h-[31.35px] sm:h-[53px] sm:w-[172px] text-xs sm:text-base leading-[100%] text-white bg-linear-to-r from-[#FE34B9] to-[#903AFF]">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
