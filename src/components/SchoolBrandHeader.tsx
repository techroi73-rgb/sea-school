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
                <strong>S.E.A</strong>
                <small>Primary &amp; Higher Secondary</small>
              </span>
            </a>

            <div className="home-header-actions">
              <a href="tel:+917975365727" className="home-header-phone">
                <Phone className="w-3.5 h-3.5" /> +91 79753 65727
              </a>
              <a href={url("contact-us")} className="home-pill-outline-white">
                Call / visit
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
