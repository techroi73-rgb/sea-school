import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { pages } from "@/lib/content";
import { address, email, url } from "@/lib/identity";
import { Application, Office, Table } from "@/components/Admissions";
import { Contacts } from "@/components/Shell";
import { Enquiry } from "@/components/Enquiry";
import {
  InnerFeatureGrid,
  InnerHero,
  InnerSection,
  InnerSectionHead,
  InnerSplit,
  InnerTimeline,
} from "./InnerKit";

export function AdmissionProcedurePage() {
  return (
    <>
      <InnerHero
        variant="split"
        group="Admissions"
        title={pages["admission-procedure"].title}
        summary={pages["admission-procedure"].summary}
        photoId={325}
        eyebrow="Admissions 2027–28"
        badges={["Nursery to Class 10", "Karnataka State Board", "Parent-Friendly Process"]}
        actions={
          <a href={url("admission-enquiry")} className="ip-btn ip-btn-blue">
            Apply online now
          </a>
        }
      />

      <InnerSection tone="white">
        <InnerSplit
          photoId={325}
          photoAlt="S.E.A. School lush green campus"
          badge="Admissions Open · Academic Year 2027–28"
          eyebrow="Admission Procedure"
          title="Welcome to the"
          accent="SEA family"
          paragraphs={[
            "SEA Group of Institution provides a lush green environment which fosters capabilities in youngsters to empower them for the twenty-first century. Our endeavour has been to make sure Quality in Education and offer a platform in which gaining knowledge is experiential, sequential and a lifelong memory.",
            "Just as getting to know is child's play at SEA Group of Institution, the admission method too is straightforward and parent friendly. Follow these easy steps to be a part of the SEA family.",
          ]}
          bullets={[
            "Copy of the Birth Certificate",
            "Copy of Report Card of previous year (Class 1 onwards)",
            "Caste Certificate & Income Certificate",
            "Bank Passbook Copy, AADHAR Card Copy, TC & Two Passport Size Photographs",
          ]}
          action={{
            label: "Apply online now",
            href: url("admission-enquiry"),
            style: "blue",
          }}
        />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Why S.E.A. School"
          title="Why families choose"
          accent="our campus"
        />
        <InnerFeatureGrid
          cols={4}
          items={[
            {
              icon: Users,
              title: "Personal attention",
              text: "Caring teachers mentor each student through continuous assessment.",
              tone: "blue",
            },
            {
              icon: BookOpen,
              title: "NCERT foundation",
              text: "Structured learning from Nursery through Class 10 State Board.",
              tone: "red",
            },
            {
              icon: GraduationCap,
              title: "Hands-on labs",
              text: "Atal Tinkering Lab, science labs, and library spark curiosity.",
              tone: "gold",
            },
            {
              icon: HeartHandshake,
              title: "Values & service",
              text: "Sports, NCC, and Scouts & Guides build confidence and character.",
              tone: "blue",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Follow these easy steps"
          title="Three steps"
          accent="to join the SEA family"
        />
        <InnerTimeline
          steps={[
            {
              tag: "Step 1",
              title: "Submit Enquiry",
              text: "Submit the web Enquiry Form from this Enquiry Page or go to the school admissions office. Our counsellors will be happy to assist you and provide specific information for all your questions.",
            },
            {
              tag: "Step 2",
              title: "Register at School",
              text: "Parents are requested to visit the school Admission Office, fill the registration form and purchase the school prospectus. Kindly carry one latest coloured passport size photograph of the child and the parent along with self-attested Date of Birth certificate. Once the form is filled, submit it to the school.",
            },
            {
              tag: "Step 3",
              title: "Visit Campus & Confirm",
              text: "Parents / Guardians are invited to visit the school campus to understand the culture and ethos of the Institution. A meeting can be scheduled with the Principal by fixing a prior appointment. Admission to be made on or before the date notified, on payment of the prescribed fee.",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Eligibility & documentation"
          title="The following documents"
          accent="need to be submitted along with the Application Form"
        />
        <Application />
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSectionHead
          eyebrow="Minimum age (as of 31 May)"
          title="Entry-level"
          accent="age requirements"
          action={{ label: "Read all school policies", href: url("school-policies") }}
        />
        <div className="ip-card">
          <Table
            head={["Class", "Minimum Age as of 31 May"]}
            rows={[
              ["Nursery", "3 years"],
              ["LKG", "4 years"],
              ["UKG", "5 years"],
              ["Class 1", "6 years"],
            ]}
          />
        </div>
      </InnerSection>
    </>
  );
}

export function AdmissionEnquiryPage() {
  return (
    <>
      <InnerHero
        variant="brand"
        group="Admissions"
        title={pages["admission-enquiry"].title}
        summary={pages["admission-enquiry"].summary}
        eyebrow="Admissions Open · 2027–28"
        badges={["Nursery to Class 10", "K.R. Puram, Bengaluru", "Quick Response"]}
      />

      <InnerSection tone="sky">
        <InnerFeatureGrid
          cols={4}
          items={[
            {
              icon: Calendar,
              title: "Academic Year 2027–28",
              text: "Enquiries open for Nursery, LKG, UKG, and Classes 1 to 10.",
              tone: "blue",
            },
            {
              icon: Clock,
              title: "Office Hours",
              text: "Mon–Fri: 8:30 AM – 4:00 PM · Saturday: 8:30 AM – 1:00 PM.",
              tone: "red",
            },
            {
              icon: Phone,
              title: "Admissions Desk",
              text: "+91 78299 34560 / +91 79753 65727 for fee & seat guidance.",
              tone: "gold",
            },
            {
              icon: FileCheck2,
              title: "Guided Campus Visit",
              text: "Tour classrooms, labs, library, and grounds with our staff.",
              tone: "blue",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Online enquiry"
          title="Submit your"
          accent="admission enquiry"
          subtitle="Our admissions team will respond promptly with next steps and campus visit availability."
        />
        <Office admission />
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSectionHead
          eyebrow="After you submit"
          title="What happens"
          accent="next"
        />
        <InnerTimeline
          steps={[
            {
              tag: "1. Review",
              title: "Counsellor Callback",
              text: "Our office reviews your child's grade and contacts you with seat availability.",
            },
            {
              tag: "2. Tour",
              title: "Campus Visit & Meeting",
              text: "Visit K.R. Puram campus and meet with the Principal by appointment.",
            },
            {
              tag: "3. Enrol",
              title: "Document Verification",
              text: "Submit required records and complete admission formalities.",
            },
          ]}
        />
      </InnerSection>
    </>
  );
}

export function ContactUsPage() {
  return (
    <>
      <InnerHero
        variant="brand"
        group="School information"
        title={pages["contact-us"].title}
        summary={pages["contact-us"].summary}
        eyebrow="Get in touch"
        badges={["K.R. Puram, Bengaluru 560049", "Mon–Sat Office Hours"]}
      />

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Direct channels"
          title="Reach our"
          accent="school office"
        />
        <InnerFeatureGrid
          cols={4}
          items={[
            {
              icon: Phone,
              title: "Phone",
              text: "+91 79753 65727 · +91 78299 34560",
              href: "tel:+917975365727",
              tone: "blue",
            },
            {
              icon: Mail,
              title: "Email",
              text: email,
              href: `mailto:${email}`,
              tone: "red",
            },
            {
              icon: MapPin,
              title: "Campus Address",
              text: address,
              tone: "gold",
            },
            {
              icon: Clock,
              title: "Visiting Hours",
              text: "Mon–Fri 8:30 AM – 4:00 PM · Sat 8:30 AM – 1:00 PM",
              tone: "blue",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Send a message"
          title="Write to"
          accent="S.E.A. School"
        />
        <div className="ip-split" style={{ alignItems: "start" }}>
          <Enquiry admissions={false} />
          <div className="ip-card" style={{ padding: 26 }}>
            <span className="ip-eyebrow">• Office desk</span>
            <h3 className="text-xl font-extrabold mb-3" style={{ color: "var(--ip-navy)" }}>
              School Office Contacts
            </h3>
            <Contacts />
            <p className="text-sm mt-4" style={{ color: "var(--ip-muted)" }}>
              Parents are welcome to schedule a guided tour of our classrooms,
              science laboratories, Atal Tinkering Lab, library, and sports grounds.
            </p>
            <div className="mt-4">
              <a href={url("admission-enquiry")} className="ip-btn ip-btn-blue">
                Go to Admissions Enquiry
              </a>
            </div>
          </div>
        </div>
      </InnerSection>

      <InnerSection tone="slate">
        <InnerSectionHead
          eyebrow="Directions"
          title="Find us in"
          accent="K.R. Puram, Bengaluru"
        />
        <div className="ip-split">
          <div className="ip-card" style={{ padding: 26 }}>
            <span className="ip-eyebrow">• Campus location</span>
            <h3
              className="text-xl font-extrabold mb-2"
              style={{ color: "var(--ip-navy)" }}
            >
              S.E.A. Primary &amp; Higher Secondary School
            </h3>
            <p className="text-sm mb-3" style={{ color: "var(--ip-body)" }}>
              {address}
            </p>
            <p className="text-sm mb-4" style={{ color: "var(--ip-muted)" }}>
              Monday to Friday: 8:30 AM – 4:00 PM
              <br />
              Saturday: 8:30 AM – 1:00 PM
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=S.E.A+Primary+and+Higher+Secondary+School+KR+Puram+Bengaluru"
                target="_blank"
                rel="noopener"
                className="ip-btn ip-btn-blue"
              >
                Open in Google Maps
              </a>
              <a href={url("admission-enquiry")} className="ip-btn ip-btn-outline">
                Admission Enquiry
              </a>
            </div>
          </div>
          <div
            style={{
              borderRadius: 20,
              overflow: "hidden",
              border: "3px solid #ffffff",
              boxShadow: "var(--ip-shadow)",
              background: "#e2e8f0",
              minHeight: 300,
            }}
          >
            <iframe
              title="S.E.A. School K.R. Puram Map"
              src="https://www.google.com/maps?q=S.E.A+Primary+and+Higher+Secondary+School+KR+Puram+Bengaluru&output=embed"
              width="100%"
              height="320"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </InnerSection>
    </>
  );
}

export function PoliciesPage({
  slug,
}: {
  slug: "school-policies" | "terms-conditions" | "privacy";
}) {
  const page = pages[slug];
  return (
    <>
      <InnerHero
        variant="brand"
        group="Admissions & Governance"
        title={page.title}
        summary={page.summary}
        eyebrow="School Guidelines"
        badges={["Transparent Policies", "Student Safety & Conduct"]}
      />

      <InnerSection tone="sky">
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: ShieldCheck,
              title: "Clear Standards",
              text: "Guidelines designed to keep campus routines fair, safe, and supportive for every family.",
              tone: "blue",
            },
            {
              icon: ClipboardCheck,
              title: "Attendance & Conduct",
              text: "Consistent attendance and respectful behaviour foster steady academic progress.",
              tone: "red",
            },
            {
              icon: FileText,
              title: "Parent Partnership",
              text: "Open communication with the school office ensures smooth resolution of any query.",
              tone: "gold",
            },
          ]}
        />
      </InnerSection>

      {slug === "school-policies" && (
        <>
          <InnerSection tone="white">
            <InnerSectionHead
              eyebrow="Entry criteria"
              title="Minimum age"
              accent="for admission"
              subtitle="Age is calculated as of 31 May of the admission year."
            />
            <div className="ip-split">
              <div className="ip-split-col">
                <Table
                  head={["Class", "Minimum age"]}
                  rows={[
                    ["Nursery", "3 years"],
                    ["LKG", "4 years"],
                    ["UKG", "5 years"],
                    ["Class 1", "6 years"],
                  ]}
                />
              </div>
              <div className="ip-split-col">
                <div className="ip-prose-stack">
                  <div className="ip-prose-card">
                    <p>
                      <strong>Attendance &amp; Promotion:</strong> Students need
                      75% attendance to take exams. Promotion is based on
                      continuous and comprehensive evaluation.
                    </p>
                  </div>
                  <div className="ip-prose-card">
                    <p>
                      <strong>Fee Schedule:</strong> First-half fees are due by
                      the first week of April and second-half fees by 10
                      September. Return bus fares depend on distance and are
                      collected in June and November.
                    </p>
                  </div>
                </div>
                <ul className="ip-checklist">
                  <li>
                    <CheckCircle2 />
                    <span>75% minimum attendance</span>
                  </li>
                  <li>
                    <CheckCircle2 />
                    <span>Continuous assessment</span>
                  </li>
                </ul>
              </div>
            </div>
          </InnerSection>
        </>
      )}

      {slug === "terms-conditions" && (
        <>
          <InnerSection tone="white">
            <InnerSectionHead
              eyebrow="Dress code & routine"
              title="Uniform schedule &"
              accent="daily responsibilities"
            />
            <div className="ip-split">
              <div className="ip-split-col">
                <Table
                  head={["Day", "Uniform"]}
                  rows={[
                    ["Monday, Thursday & Friday", "Regular blue"],
                    ["Tuesday & Wednesday", "Tracksuit"],
                    ["Saturday", "White"],
                  ]}
                />
                <div className="ip-prose-stack">
                  <div className="ip-prose-card">
                    <p>
                      Activity groups, NCC, Scouts and Guides wear their
                      respective uniforms on Tuesdays only.
                    </p>
                  </div>
                  <div className="ip-prose-card">
                    <p>
                      Girls wear two plaits with black ribbons, switching to
                      white ribbons for tracksuits and white uniforms. Boys
                      must have short, regular haircuts and may not wear
                      earrings. Keep nails trimmed; watches, bangles, gold
                      ornaments, expensive jewellery and fancy costumes are not
                      allowed.
                    </p>
                  </div>
                </div>
              </div>
              <div className="ip-split-col">
                <div className="ip-prose-stack">
                  <div className="ip-prose-card">
                    <p>
                      <strong>Daily Responsibilities:</strong> Bring the school
                      diary signed by a parent each day, keep classrooms and
                      grounds clean, and handle school equipment carefully.
                    </p>
                  </div>
                  <div className="ip-prose-card">
                    <p>
                      Mobile phones and riding motor vehicles are prohibited for
                      students. Stay home during contagious illness.
                    </p>
                  </div>
                  <div className="ip-prose-card">
                    <p>
                      Late arrival and early departure are not permitted; only
                      parents may collect children in an emergency during school
                      hours. Make payments only when notified by school diary or
                      circular.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </InnerSection>
        </>
      )}

      {slug === "privacy" && (
        <InnerSection tone="white">
          <InnerSectionHead
            eyebrow="Data & forms"
            title="Privacy &"
            accent="information handling"
          />
          <InnerFeatureGrid
            cols={3}
            items={[
              {
                icon: FileText,
                title: "Contact & admission forms",
                text: "When you submit a form, the website forwards your contact details and message to the school's enquiry service without keeping a separate public database of submissions.",
                tone: "blue",
              },
              {
                icon: ShieldCheck,
                title: "External services",
                text: "Embedded maps and videos connect to Google Maps and YouTube. WhatsApp links open that service under their respective privacy policies.",
                tone: "red",
              },
              {
                icon: Mail,
                title: "Questions about your info",
                text: `For any questions about parent or student records, contact the school office directly at ${email}.`,
                href: `mailto:${email}`,
                tone: "gold",
              },
            ]}
          />
        </InnerSection>
      )}
    </>
  );
}
