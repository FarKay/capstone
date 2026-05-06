import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="w-full sm:pl-[120px] pl-0">
      <div className="mt-[34px] mx-[35px] sm:mr-[56px] flex flex-col gap-1 sm:gap-0 items-center sm:items-end">
        <h2 className="font-bold text-base sm:text-[36px] leading-[100%] text-white text-center sm:text-right">
          Igniting a Revolution in HR Innovation
        </h2>

        <Image
          src="/curved line.png"
          alt="curved line"
          width={253}
          height={11}
          className="w-[115px] sm:w-[253px] ml-auto"
        />
      </div>
      <div className="flex flex-col sm:flex-row mt-[40px]">
        <div className="flex flex-col items-center sm:items-start mx-0 sm:mx-0">
          <Image
            src="/bulb.png"
            alt="bulb"
            width={53}
            height={73}
            className="sm:h-[73px] sm:w-[53px] w-[18px] h-[26px] absolute top-[150px] left-[260px] sm:left-[600px]"
          />
          <h1 className="font-bold text-[32px] sm:text-[80px] leading-[100%] text-white font-clash">
            getlinked Tech
          </h1>
          <div className="flex flex-row items-center">
            <h1 className="font-bold text-[32px] sm:text-[80px] leading-[100%] text-white font-clash">
              Hackathon <span className="text-[#D434FE]">1.0</span>
            </h1>
            <Image
              src="/chain.png"
              alt="chain"
              width={86}
              height={86}
              className="sm:w-[86px] sm:h-[86px] w-[32.8px] h-[32.8px]"
            />
            <Image
              src="/explosion.png"
              alt="explosion"
              width={58}
              height={59}
              className="sm:w-[58px] sm:h-[58px] w-[22.12px] h-[22.12px]"
            />
          </div>

          <p className="mt-2 mx-[66px] sm:mx-0 text-white text-[13px] sm:text-xl leading-[166%] text-center sm:text-left">
            Participate in getlinked tech Hackathon 2023 stand a chance to win a
            Big prize
          </p>
          <button className="w-fit rounded px-13 py-4 text-white bg-linear-to-r from-[#FE34B9] to-[#903AFF] mt-[41px]">
            Register
          </button>
          <div className="flex gap-4 mt-12 sm:mt-[77px] font-unica">
            {["H", "M", "S"].map((label, i) => (
              <div key={i} className="relative text-white">
                <span className="text-[48px] sm:text-[64px] leading-none">
                  00
                </span>
                <span className="absolute bottom-2 -right-1.5 text-[12px] sm:text-[16px]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Image
            src="/hero.png"
            alt="a man wearing smart glasses"
            width={828}
            height={715}
          />
        </div>
      </div>
    </div>
  );
}
