import Image from "next/image";
import { name, affiliation } from "@/lib/identity";
import { navigation, direct } from "@/lib/navigation";
import announcements from "@/lib/announcements.json";
import { HeaderQuickLinks } from "./HeaderQuickLinks";
import { NewsMarquee } from "./NewsMarquee";
import { MainNavigation } from "./MainNavigation";

export function SchoolBrandHeader() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <NewsMarquee items={announcements} />
      <header className="school-header">
        <div className="school-bar flex items-center">
          <a
            className="school-identity inline-flex items-center"
            aria-label={name}
            href="/"
          >
            <Image
              src="/crest.png"
              width={1524}
              height={1484}
              sizes="60px"
              loading="eager"
              alt="SEA school crest"
            />
            <span>
              <strong>{name}</strong>
              <span>{affiliation}</span>
            </span>
          </a>
          <HeaderQuickLinks />
          <MainNavigation sections={navigation} direct={direct} />
        </div>
      </header>
    </>
  );
}
