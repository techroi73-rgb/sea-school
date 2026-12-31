import { Mail, Phone, GraduationCap } from "lucide-react";
import { email, url } from "@/lib/identity";
export function HeaderQuickLinks() {
  return (
    <div className="school-quick flex items-center">
      <a href={"mailto:" + email}>
        <Mail />
        {email}
      </a>
      <a href="tel:+917975365727">
        <Phone />
        +91 79753 65727
      </a>
      <a href={url("admission-enquiry")}>
        <GraduationCap />
        Admissions Open 2027–28
      </a>
    </div>
  );
}
