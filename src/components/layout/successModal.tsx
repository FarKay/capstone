"use client";

import { Dialog } from "@headlessui/react";
import Image from "next/image";

export default function SuccessModal({ isOpen, onClose }) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      {/* BACKDROP */}
      <div
        className="fixed inset-0 bg-[#150E28] opacity-95"
        aria-hidden="true"
      />

      {/* MODAL CONTAINER */}
      <div className="fixed inset-0 flex items-center justify-center px-[37px]">
        <Dialog.Panel className="relative w-full max-w-[699px] rounded-[5px] border border-[#D434FE]  py-[28px] px-[37px] sm:px-[60px] sm:pt-[50px] sm:pb-[70px] text-center shadow-lg">
          <div className="relative flex justify-center items-center mt-6">
            {/* GREEN CHECK */}
            <Image
              src="/check.png"
              alt="success"
              width={288}
              height={288}
              className="w-[174px] h-[174px] sm:w-[288px] sm:h-[288px] -translate-x-10 sm:-translate-x-24"
            />

            {/* CELEBRATION GUY */}
            <Image
              src="/celebration.png"
              alt="celebration"
              width={305}
              height={305}
              className="absolute left-1/2 -translate-x-[25%] -top-0 w-[184px] h-[184px] sm:w-[305px] sm:h-[305px] z-10"
            />
          </div>

          <h2 className="mt-10 text-base sm:text-[32px] leading-[100%] font-semibold text-white">
            Congratulations you have successfully Registered!
          </h2>
          <div className="flex items-end justify-center">
            <p className="mt-6 text-xs sm:text-sm font-semibold leading-[100%] text-white">
              Yes, it was easy and you did it! check your mail box for next step
            </p>
            <Image
              src="/winkemoji.png"
              alt="wink emoji"
              width={20}
              height={20}
              className="size-5"
            />
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full rounded bg-gradient-to-r from-[#FE34B9] to-[#903AFF] py-3 text-white text-base leading-[100%]"
          >
            Back
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
