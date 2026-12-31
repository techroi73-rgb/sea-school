import "./globals.css";
import { SchoolBrandHeader } from "@/components/SchoolBrandHeader";
import "./header.css";
import "./home.css";
import { Footer } from "@/components/Shell";
import { BackToTop } from "@/components/BackToTop";
import { MotionProvider } from "@/components/Motion";
import { origin, name, email, address, affiliation } from "@/lib/identity";
import type { ReactNode } from "react";
export const metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/crest.png" },
};
const school = {
  "@context": "https://schema.org",
  "@type": "School",
  name,
  email,
  address,
  url: origin,
  logo: origin + "/crest.png",
  telephone: ["+917975365727", "+917829934560"],
  description: affiliation,
  foundingDate: "2001",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(school) }}
        />
        <MotionProvider>
          <SchoolBrandHeader />
          <main id="main">{children}</main>
          <Footer />
          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
