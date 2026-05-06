type Props = {
  item: {
    id: number;
    title: string;
    description: string;
    date: string;
    align: "left" | "right";
  };
};

export default function TimelineItem({ item }: Props) {
  const isLeft = item.align === "left";

  return (
    <div className="relative mb-5 sm:mb-12">
      {/* MOBILE */}
      <div className="flex md:hidden gap-4 items-start">
        <div className="flex flex-col items-center">
          <div className="w-[2px] h-full bg-gradient-to-b from-[#FE34B9] to-[#903AFF]" />
          <div className="z-10 flex items-center justify-center w-[19px] h-[19px] rounded-full bg-gradient-to-r from-[#FE34B9] to-[#903AFF] text-white text-sm font-bold mt-[70px]">
            {item.id}
          </div>
        </div>

        <div>
          <h3 className="text-[#D434FE] font-bold text-[12px]">{item.title}</h3>
          <p className="text-xs text-white mt-1">{item.description}</p>
          <p className="text-[#D434FE] font-bold text-[12px] mt-1">
            {item.date}
          </p>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:grid md:grid-cols-3 items-center">
        <div className={`${isLeft ? "text-right pr-8" : ""}`}>
          {isLeft ? (
            <>
              <h3 className="text-[#D434FE] font-bold text-2xl sm:text-end">
                {item.title}
              </h3>
              <p className="text-sm text-white mt-3 sm:text-end">
                {item.description}
              </p>
            </>
          ) : (
            <p className="text-[#D434FE] text-2xl font-bold sm:text-end">
              {item.date}
            </p>
          )}
        </div>

        <div className="flex justify-center">
          <div className="size-[53px] rounded-full bg-gradient-to-r from-[#FE34B9] to-[#903AFF] flex items-center justify-center text-white font-bold text-2xl">
            {item.id}
          </div>
        </div>

        <div className="pl-8">
          {isLeft ? (
            <p className="text-[#D434FE] text-2xl font-bold sm:text-start">
              {item.date}
            </p>
          ) : (
            <>
              <h3 className="text-[#D434FE] font-bold text-2xl sm:text-start">
                {item.title}
              </h3>
              <p className="text-sm text-white mt-3 sm:text-start">
                {item.description}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
