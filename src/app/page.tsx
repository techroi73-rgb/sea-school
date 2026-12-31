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
import { seo } from "@/lib/content";

export const metadata = seo("index");

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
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
    </div>
  );
}
