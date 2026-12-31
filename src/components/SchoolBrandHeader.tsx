"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { name, affiliation, url } from "@/lib/identity";
import { navigation, direct } from "@/lib/navigation";
import announcements from "@/lib/announcements.json";
import { HeaderQuickLinks } from "./HeaderQuickLinks";
import { NewsMarquee } from "./NewsMarquee";
import { MainNavigation } from "./MainNavigation";

export function SchoolBrandHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  if (isHome) {
    return (
      <>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="home-header">
          <div className="home-header-inner">
            <div className="flex items-center gap-6">
              <a className="home-brand-pill" aria-label={name} href="/">
                <Image
                  src="/crest.png"
                  width={1524}
                  height={1484}
                  sizes="40px"
                  loading="eager"
                  alt="SEA school crest"
                />
                <span>
                  <strong className="home-brand-sea">S.E.A</strong>
                  <small>PRIMARY AND HIGHER SECONDARY SCHOOL</small>
                </span>
              </a>
              <span className="home-header-open">
                <i aria-hidden="true" />
                ADMISSIONS OPEN 2027–28
              </span>
            </div>

            <div className="home-header-actions">
              <a href={url("about-us")} className="home-header-phone">
                About us
              </a>
              <a href="tel:+917975365727" className="home-pill-outline-white">
                <Phone className="w-3.5 h-3.5" /> Call admissions
              </a>
              <a href={url("admission-enquiry")} className="home-pill-gold">
                Apply now
              </a>
              <MainNavigation sections={navigation} direct={direct} />
            </div>
          </div>
        </header>
      </>
    );
  }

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
