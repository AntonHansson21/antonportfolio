import type { Metadata } from "next";
import ShowroomNav from "@/components/showroom/ShowroomNav";
import ShowroomHero from "@/components/showroom/ShowroomHero";
import ShowroomGrid from "@/components/showroom/ShowroomGrid";
import ShowroomFooter from "@/components/showroom/ShowroomFooter";

export const metadata: Metadata = {
  title: "Showroom — Anton Hansson",
  description:
    "Side projects, branding experiments, and personal work by Anton Hansson — digital experience designer at Unisport.",
};

export default function ShowroomPage() {
  return (
    <div data-showroom>
      <ShowroomNav />
      <ShowroomHero />
      <ShowroomGrid />
      <ShowroomFooter />
    </div>
  );
}
