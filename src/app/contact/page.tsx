import ContactForm from "@/components/contactForm";
import Navbar from "@/components/layout/Navbar";
import ArrowIcon from "@/icons/arrowicon";
import { FacebookIcon } from "@/icons/facebookicon";
import { InstagramIcon } from "@/icons/instagramicon";
import { LinkedInIcon } from "@/icons/linkedinicon";
import { XIcon } from "@/icons/xicon";
import React from "react";

export default function ContactPage() {
  return (
    <main className="w-full bg-[#150E28] text-white">
      <div className="hidden sm:block">
        <Navbar />
      </div>
      <div className="sm:hidden p-[1px] size-[24.5px] rounded-full mt-[47px] ml-[51px] bg-gradient-to-b from-[#903AFF] to-[#FF26B9]">
        <div className="size-[23px] bg-[#150E28] rounded-full flex items-center justify-center">
          <ArrowIcon className="w-[3.07px] h-[5.37px] text-white" />
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-between items-center mx-0 sm:mx-[200px] sm:mt-[100px] mt-0">
        <div className="hidden sm:flex flex-col gap-[35px]">
          <div className="flex flex-col gap-[17px]">
            <h2 className="font-semibold text-[32px] leading-[100%] text-[#D434FE] font-clash">
              Get in touch
            </h2>
            <p className="text-base leading-[100%]">Contact Information</p>
            <p className="text-base leading-[100%]">
              27,Alara Street Yaba 100012 Lagos State
            </p>
            <p className="text-base leading-[100%]">Call Us : 07067981819</p>
            <p className="text-base leading-[100%]">
              we are open from Monday-Friday 08:00am - 05:00pm
            </p>
          </div>
          <div className="flex flex-col gap-[14px]">
            <p className="text-base leading-[100%] text-[#D434FE]">Share on</p>
            <div className="flex items-center gap-4">
              <InstagramIcon size={24} />
              <XIcon className="w-[19px] h-[17px]" />
              <FacebookIcon className="w-[10.5px] h-[20px]" />
              <LinkedInIcon size={24} />
            </div>
          </div>
        </div>
        <div className="max-w-[617px] w-full px-[49px] sm:px-[90px] pt-[41px] pb-[67px] border-0 bg-transparent  sm:border sm:border-[#FFFFFF08] sm:bg-[#FFFFFF08] rounded-[12px] flex flex-col gap-[34px] justify-center shadow-none sm:shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
          <div>
            <h2 className="text-[20px] leading-[100%] font-semibold text-[#D434FE]">
              Questions or need assistance?
            </h2>
            <h2 className="text-[20px] leading-[100%] font-semibold text-[#D434FE] mt-[7px]">
              Let us know about it!
            </h2>
            <p className="block sm:hidden mt-[24px] text-xs leading-[100%] text-white">
              Email us below to any question related to our event
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
      <footer className="flex flex-col gap-[5px] justify-center items-center mb-[37px] sm:hidden">
        <p className="text-xs leading-[100%] text-[#D434FE] font-monsterrat">
          Share on
        </p>
        <div className="flex items-center gap-4">
          <InstagramIcon className="w-[13.8px] h-[13.8px]" />
          <XIcon className="w-[13.11px] h-[11.73px]" />
          <FacebookIcon className="w-[7.24px] h-[13.8px]" />
          <LinkedInIcon size={16.56} />
        </div>
      </footer>
    </main>
  );
}
