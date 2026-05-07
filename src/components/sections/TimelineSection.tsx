import TimelineItem from "../timeline/TimelineItem";

type TimelineItemType = {
  id: number;
  title: string;
  description: string;
  date: string;
  align: "left" | "right";
};

export const timelineData: TimelineItemType[] = [
  {
    id: 1,
    title: "Hackathon Announcement",
    description:
      "The getlinked tech hackathon 1.0 is formally announced to the general public and teams begin to get ready to register",
    date: "November 18, 2023",
    align: "left",
  },
  {
    id: 2,
    title: "Teams Registration begins",
    description:
      "Interested teams can now show their interest in the getlinked tech hackathon 1.0 2023 by proceeding to register",
    date: "November 18, 2023",
    align: "right",
  },
  {
    id: 3,
    title: "Teams Registration ends",
    description: "Interested Participants are no longer Allowed to register",
    date: "November 18, 2023",
    align: "left",
  },
  {
    id: 4,
    title: "Announcement of accepted teams",
    description:
      "All teams whom idea has been accepted into getlinked tech hackathon 1.0 2023 are formally announced",
    date: "November 18, 2023",
    align: "right",
  },
  {
    id: 5,
    title: "Hackathon Begins",
    description:
      "Accepted teams can now proceed to build their ground breaking skill driven solutions",
    date: "November 18, 2023",
    align: "left",
  },
  {
    id: 6,
    title: "Demo Day",
    description:
      "Teams get the opportunity to pitch their projects to judges. The winner of the hackathon will also be announced on this day",
    date: "November 18, 2023",
    align: "right",
  },
];

export default function TimelineSection() {
  return (
    <section className="w-full py-[72px] sm:px-[140px] px-[30px] flex flex-col items-center">
      <h2 className="font-bold text-[20px] sm:text-[32px] text-center">
        Timeline
      </h2>

      <p className="text-sm mt-3 mx-[49px] mb-[56px] text-center">
        Here is the breakdown of the time we anticipate using
      </p>

      <div className="relative mt-[50px]">
        <div className="absolute left-2 md:left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-[#FE34B9] to-[#903AFF] transform md:-translate-x-1/2" />

        {timelineData.map((item) => (
          <TimelineItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
