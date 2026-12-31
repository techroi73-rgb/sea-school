"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { affiliation, name, address, email, url } from "@/lib/identity";
import { pages } from "@/lib/content";

function Brand() {
  return (
    <a href="/" className="brand" aria-label={name}>
      <Image
        width={1524}
        height={1484}
        alt="School crest"
        src="/crest.png"
        sizes="52px"
      />
      <span>
        SEA Primary and <br />
        Higher Secondary School
      </span>
    </a>
  );
}

export function Contacts() {
  return (
    <div className="contacts">
      <a href="/contact-us.html">
        <MapPin />
        {address}
      </a>
      <a href="tel:+917975365727">
        <Phone />
        +91 79753 65727
      </a>
      <a href="tel:+917829934560">
        <Phone />
        +91 78299 34560
      </a>
      <a href={"mailto:" + email}>
        <Mail />
        {email}
      </a>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <footer className="home-footer">
        <div className="home-wrap">
          <div className="home-footer-grid">
            <div>
              <a
                href="/"
                className="home-brand-pill mb-4"
                aria-label={name}
              >
                <Image
                  width={1524}
                  height={1484}
                  alt="School crest"
                  src="/crest.png"
                  sizes="40px"
                />
                <span>
                  <strong className="home-brand-sea">S.E.A</strong>
                  <small>Primary &amp; Higher Secondary School</small>
                </span>
              </a>
              <p className="text-sm leading-relaxed max-w-xs text-slate-300 mt-3">
                Serving families in K.R. Puram, Bengaluru since 2001, from
                Nursery to Class 10. {affiliation}.
              </p>
            </div>

            <div>
              <h4>Explore</h4>
              <div className="home-footer-links">
                {[
                  "about-us",
                  "curriculam",
                  "admission-enquiry",
                  "infrastructure",
                  "achievements",
                  "photo-gallery",
                  "core-team",
                  "our-teachers",
                  "latest-news",
                  "events",
                ].map((p) => (
                  <a href={url(p)} key={p}>
                    {pages[p].title}
                  </a>
                ))}
              </div>
            </div>

            <div className="home-footer-contact">
              <h4>Contact &amp; visiting hours</h4>
              <a href="/contact-us.html">{address}</a>
              <a href="tel:+917975365727">+91 79753 65727</a>
              <a href="tel:+917829934560">+91 78299 34560</a>
              <a href={"mailto:" + email}>{email}</a>
              <p className="mt-2">Mon–Fri: 8:30 AM – 4:00 PM · Sat: 8:30 AM – 1:00 PM</p>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>
              © {new Date().getFullYear()} {name}
            </span>
            <div className="flex gap-5">
              <a href="/privacy.html">Privacy policy</a>
              <a href="/terms-conditions.html">Terms &amp; conditions</a>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer>
      <div className="wrap">
        <div className="footergrid">
          <div>
            <Brand />
            <div className="affiliation">{affiliation}</div>
            <p>
              Serving families in K.R. Puram, Bengaluru since 2001, from Nursery
              to Class 10.
            </p>
            <a href="https://wa.me/917829934560">
              <MessageCircle /> WhatsApp
            </a>
          </div>
          {Object.entries({
            School: [
              "about-us",
              "core-team",
              "our-teachers",
              "infrastructure",
              "achievements",
              "photo-gallery",
            ],
            Learning: [
              "curriculam",
              "atal",
              "library",
              "activities",
              "sports",
              "magazine",
            ],
            "For families": [
              "admission-enquiry",
              "admission-procedure",
              "school-policies",
              "transportation",
              "latest-news",
              "events",
            ],
          }).map(([title, items]) => (
            <div key={title}>
              <strong>{title}</strong>
              {items.map((p) => (
                <a href={url(p)} key={p}>
                  {pages[p].title}
                </a>
              ))}
            </div>
          ))}
          <div>
            <strong>Contact us</strong>
            <Contacts />
          </div>
        </div>
        <div className="legal flex flex-wrap gap-5">
          <span className="mr-auto">
            © {new Date().getFullYear()} {name}
          </span>
          <a href="/privacy.html">Privacy policy</a>
          <a href="/terms-conditions.html">Terms &amp; conditions</a>
        </div>
      </div>
    </footer>
  );
}
