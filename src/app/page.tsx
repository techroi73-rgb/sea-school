import { Hero } from "@/components/Hero";
import {
  HomeStatsStrip,
  HomeSeaLetters,
  HomeSeaNow,
  HomeLittleSteps,
  HomePrincipal,
  HomeVisionAndTeachers,
  HomeCampusDiscovery,
  HomeMemoriesGallery,
  HomeNewsSocialGrid,
  HomeAdventureCTA,
} from "@/components/HomeRedesign";
import { HomeMotionScope } from "@/components/motion/HomeMotionScope";
import { ScoutGuide } from "@/components/scout/ScoutGuide";
import { seo } from "@/lib/content";

export const metadata = seo("index");

export default function Home() {
  return (
    <HomeMotionScope>
      <div data-scout-section="hero">
        <Hero />
      </div>
      <HomeStatsStrip />
      <HomeSeaLetters />
      <HomeSeaNow />
      <HomeLittleSteps />
      <HomePrincipal />
      <HomeVisionAndTeachers />
      <HomeCampusDiscovery />
      <HomeMemoriesGallery />
      <HomeNewsSocialGrid />
      <HomeAdventureCTA />
      <ScoutGuide />
    </HomeMotionScope>
  );
}
