import {
  Award,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  PenTool,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import Image from "next/image";
import { school } from "@/lib/content";
import { affiliation, name, url } from "@/lib/identity";
import { Academics } from "@/components/Sections";
import { Team } from "@/components/Archive";
import { Photo } from "@/components/UI";
import {
  InnerHero,
  InnerHighlightQuote,
  InnerSection,
  InnerSectionHead,
  InnerSplit,
  InnerStatsBand,
  InnerTimeline,
  InnerFeatureGrid,
} from "./InnerKit";
import { InnerReveal } from "./InnerMotion";

export function AboutUsPage() {
  return (
    <>
      <InnerHero
        variant="split"
        group="About Us"
        title="About S.E.A. School"
        summary={`${name} in K.R. Puram, Bengaluru — nurturing curiosity, strong academic foundations, and character since 2001.`}
        photoId={325}
        eyebrow="Established 2001 · K.R. Puram"
        badges={[affiliation, "Nursery to Class 10", "25th Jubilee Year"]}
        actions={
          <>
            <a href={url("admission-enquiry")} className="ip-btn ip-btn-blue">
              Admissions 2027–28
            </a>
            <a href={url("principals-message")} className="ip-btn ip-btn-outline">
              Principal&apos;s message
            </a>
          </>
        }
      />

      <InnerSection tone="white">
        <InnerSplit
          photoId={328}
          photoAlt="Students reading together in the school library"
          badge="Founded in 2001"
          eyebrow="Our legacy"
          title="Rooted in values."
          accent="Growing with purpose."
          paragraphs={[
            `Shri A. Krishnappa founded ${name} in K.R. Puram, Bengaluru in 2001 with a clear conviction: children from every economic background deserve access to quality education.`,
            "SEA Primary and Higher Secondary School was established in the year 2001 by the Founder Chairman Shri A. Krishnappaji with the great vision and mission of creating world-class citizens by giving the best education at a nominal fee so that people of all economic levels can receive excellent education. The name SEA defines: S — Smart Education, E — Excellent Infrastructure, A — Amazing Activities.",
            "Accordingly, SEA Primary and Higher Secondary School, which follows the Karnataka State Government syllabus, provides quality education to students with well-qualified, dedicated, and trained teaching faculty who give individual care and motherly affection.",
            "Every year we achieve strong results in the SSLC board examination with top marks. Our alumni lead successful lives around the world as Efficacious Engineers, Dynamic Doctors, Philanthropic Politicians, Bodacious Businessmen, Tranquil Teachers, and Charismatic Citizens of India. NCERT textbooks are used for all core subjects and languages.",
            "Over two decades later, our campus brings together NCERT-aligned academics, Atal Tinkering Lab innovation, sports, NCC, Scouts & Guides, and caring educators who know every learner personally.",
          ]}
          bullets={[
            "Affiliated to the Karnataka State Board (Nursery to Class 10)",
            "Individual attention through continuous assessment",
            "Balanced focus on academics, sports, arts, and service",
            "Safe K.R. Puram campus with 65+ dedicated educators",
          ]}
          action={{
            label: "Read Founder's message",
            href: url("founders-message"),
            style: "blue",
          }}
        />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Our journey"
          title="Milestones of"
          accent="growth & service"
          subtitle="From our founding in 2001 to commemorating our Silver Jubilee, every milestone reflects our commitment to learners."
        />
        <InnerTimeline
          steps={[
            {
              tag: "2001",
              title: "Foundation in K.R. Puram",
              text: "Founded by Shri A. Krishnappa to make quality, value-based schooling accessible to families across backgrounds.",
            },
            {
              tag: "Academics",
              title: "Nursery to Class 10",
              text: "Structured Foundational, Primary, and Secondary stages following Karnataka State Board and NCERT textbooks.",
            },
            {
              tag: "Innovation",
              title: "Atal Tinkering Lab & Clubs",
              text: "Hands-on STEM robotics, science laboratories, NCC, and Scouts & Guides build curiosity and citizenship.",
            },
            {
              tag: "2025+",
              title: "Silver Jubilee & Beyond",
              text: "Celebrating 25 years of inspiring minds and shaping futures with 65+ dedicated educators.",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Purpose & direction"
          title="Vision &"
          accent="Mission"
        />
        <div className="ip-grid-2">
          <InnerReveal>
            <div
              className="ip-card h-full"
              style={{ borderTop: "4px solid var(--ip-blue)" }}
            >
              <span className="ip-card-icon blue">
                <Eye className="w-5 h-5" />
              </span>
              <h3>Our Vision</h3>
              <p>
                To make quality education accessible to children from every
                background while nurturing intellectual curiosity, confidence,
                empathy, and lifelong values.
              </p>
            </div>
          </InnerReveal>
          <InnerReveal delay={0.08}>
            <div
              className="ip-card h-full"
              style={{ borderTop: "4px solid var(--ip-red)" }}
            >
              <span className="ip-card-icon red">
                <Target className="w-5 h-5" />
              </span>
              <h3>Our Mission</h3>
              <p>
                To give every child individual attention, a strong NCERT
                academic foundation, and meaningful opportunities in sports,
                performing arts, innovation, and community service.
              </p>
            </div>
          </InnerReveal>
        </div>
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSectionHead
          eyebrow="Educational philosophy"
          title="Four pillars of"
          accent="student development"
        />
        <InnerFeatureGrid
          cols={4}
          items={[
            {
              icon: Users,
              title: "Individual attention",
              text: "Teachers follow each child's progress through continuous assessment and caring mentoring.",
              href: url("our-teachers"),
              tone: "blue",
            },
            {
              icon: BookOpen,
              title: "Strong foundation",
              text: "NCERT textbooks support core subjects and languages across the State syllabus.",
              href: url("curriculam"),
              tone: "red",
            },
            {
              icon: PenTool,
              title: "Hands-on learning",
              text: "Atal Tinkering Lab workshops and working models bring science and maths to life.",
              href: url("atal"),
              tone: "gold",
            },
            {
              icon: HeartHandshake,
              title: "Service & character",
              text: "NCC and Scouts & Guides build discipline, teamwork, and civic responsibility.",
              href: url("scouts-guides"),
              tone: "blue",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Co-curricular subjects"
          title="14 co-curricular"
          accent="disciplines"
          subtitle="Alongside NCERT academics, S.E.A. School offers structured co-curricular training across arts, fitness, technology, and values."
        />
        <ul className="ip-checklist">
          {[
            "NCC Training (since 2006)",
            "Scouts & Guides (since 2005)",
            "Value Education",
            "Health Education (Address Health)",
            "General Knowledge (All India GK HRD)",
            "Personality Development",
            "Robotic Workshop (Atal Tinkering Lab)",
            "Bharatanatyam",
            "Western Dance",
            "Yoga",
            "Karate",
            "Abacus",
            "Tabala",
            "Keyboard",
          ].map((subj) => (
            <li key={subj}>
              <Sparkles />
              <span>{subj}</span>
            </li>
          ))}
        </ul>
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSectionHead
          eyebrow="Academic pathways"
          title="Learning stages"
          accent="at S.E.A."
          action={{ label: "Explore curriculum", href: url("curriculam") }}
        />
        <Academics />
      </InnerSection>
    </>
  );
}

const LEADERSHIP_ROLES: Record<
  keyof typeof school.profiles,
  { role: string; group: string; quoteFallback: string }
> = {
  "principals-message": {
    role: "Principal · S.E.A. School",
    group: "About Us",
    quoteFallback:
      "I believe that parent-teacher-student partnership and management support are essential for student success.",
  },
  "founders-message": {
    role: "Founder Chairman · S.E.A. Group of Institutions",
    group: "About Us",
    quoteFallback:
      "Quality education should reach children from every economic background with dignity and purpose.",
  },
  chairman: {
    role: "Chairman · S.E.A. Group of Institutions",
    group: "Leadership",
    quoteFallback:
      "Guided by our founder's ideals, we continue to strengthen academics, infrastructure, and student wellbeing.",
  },
  secretary: {
    role: "Secretary · S.E.A. Group of Institutions",
    group: "Leadership",
    quoteFallback:
      "Strong governance and dedicated faculty ensure a supportive learning environment for every family.",
  },
  "jt-secretary": {
    role: "Treasurer & Jt. Secretary · S.E.A. Group",
    group: "Leadership",
    quoteFallback:
      "Every resource is invested in classrooms, laboratories, and opportunities that help students thrive.",
  },
  ceo: {
    role: "Chief Executive Officer · S.E.A. Group",
    group: "Leadership",
    quoteFallback:
      "Modern pedagogy and empathetic mentoring prepare students for tomorrow's academic and life challenges.",
  },
  "vice-president": {
    role: "Vice President · S.E.A. Group of Institutions",
    group: "Leadership",
    quoteFallback:
      "Innovation, discipline, and student voice remain at the heart of our campus culture.",
  },
  director: {
    role: "Director · S.E.A. Group of Institutions",
    group: "Leadership",
    quoteFallback:
      "Academic rigour paired with character formation empowers young learners to become confident citizens.",
  },
};

export function LeadershipProfilePage({
  slug,
}: {
  slug: keyof typeof school.profiles;
}) {
  const person = school.profiles[slug];
  const meta = LEADERSHIP_ROLES[slug];
  const paragraphs = person.paragraphs;
  const highlightQuote =
    paragraphs.find((p) => p.length > 60 && p.length < 180) ?? meta.quoteFallback;

  const cleanName = person.name
    .replace(/\s*Founder,\s*Chairman\.?/i, "")
    .trim();
  const roleShort = meta.role.split(" · ")[0];

  return (
    <>
      <InnerHero
        variant="editorial"
        group={meta.group}
        title={cleanName}
        summary={meta.role}
        eyebrow="School Leadership"
        badges={["S.E.A. Primary & Higher Secondary School", "K.R. Puram, Bengaluru"]}
      />

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Message from leadership"
          title={cleanName}
          accent={`· ${roleShort}`}
        />
        <div className="ip-split ip-split-portrait">
          <InnerReveal className="ip-sticky-col">
            <div className="ip-split-col">
              <div
                className="ip-split-img"
                style={{
                  aspectRatio: "4 / 4.2",
                  width: "100%",
                  border: "4px solid var(--ip-gold)",
                }}
              >
                {slug === "principals-message" ? (
                  <Image
                    src="/principal-asha.jpg"
                    alt={cleanName}
                    fill
                    sizes="(max-width: 880px) 85vw, 380px"
                    quality={95}
                    className="object-cover"
                    style={{ objectPosition: "center 12%" }}
                  />
                ) : (
                  <Photo
                    id={person.image}
                    alt={cleanName}
                    sizes="(max-width: 880px) 85vw, 380px"
                    quality={95}
                  />
                )}
                <span
                  className="ip-split-badge"
                  style={{ textAlign: "center" }}
                >
                  {cleanName}
                </span>
              </div>

              <div className="ip-mini-facts">
                <div className="ip-mini-fact">
                  <strong>{roleShort}</strong>
                  <span>SEA Group of Institution</span>
                </div>
                <div className="ip-mini-fact">
                  <strong>Est. 2001</strong>
                  <span>25th Silver Jubilee Legacy</span>
                </div>
                <div className="ip-mini-fact">
                  <strong>State Board</strong>
                  <span>Nursery to Class 10</span>
                </div>
                <div className="ip-mini-fact">
                  <strong>K.R. Puram</strong>
                  <span>Bengaluru 560049</span>
                </div>
              </div>

              <div className="ip-prose-card">
                <p>
                  <strong>Leadership Focus:</strong> Parent-teacher-student
                  partnership, approachable mentoring, and balanced academic
                  and character growth.
                </p>
              </div>
            </div>
          </InnerReveal>

          <InnerReveal delay={0.06} className="h-full">
            <div className="ip-split-col">
              {slug === "founders-message" ? (
                <>
                  <ul className="ip-acrostic-list">
                    {[
                      ["K", "Keen in Determination"],
                      ["R", "Resourceful"],
                      ["I", "Intelligent"],
                      ["S", "Sports Man"],
                      ["H", "Highly Honored"],
                      ["N", "Notable and Novel"],
                      ["A", "Admirable"],
                      ["P", "Powerful"],
                      ["P", "Philanthropist"],
                      ["A", "Aesthetic"],
                    ].map(([letter, word], idx) => (
                      <li key={letter + idx}>
                        <span
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 6,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 12,
                            fontWeight: 800,
                            background:
                              idx % 2 === 0 ? "var(--ip-blue)" : "var(--ip-red)",
                            color: "#ffffff",
                            flexShrink: 0,
                          }}
                        >
                          {letter}
                        </span>
                        <span>{word}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="ip-prose-stack">
                    <div className="ip-prose-card">
                      <p>
                        It is the founder Chairman Shri A Krishnappa, Keen in
                        determination of establishing an educational institution
                        and his Resourcefulness and Intelligent gave rise to the
                        SEA Group of Institution in the year 2001. He being a
                        Sportsman himself gave much importance to Sports by
                        providing the best infrastructure to Sports like
                        developing badminton courts, basketball court, Indoor
                        Stadium, multipurpose auditorium etc. He is a highly
                        honored person in the society and Notable Nobel
                        personality in politics who was continuously elected as
                        a Minister and served in the Government of Karnataka for
                        more than twenty years enjoying different portfolios. He
                        is a very admirable person with Powerful commands. His
                        simple way is that he will make everyone obey his
                        order. SEA Primary and Higher Secondary School is a
                        testimony to prove that he was a philanthropist, where
                        the fees less facility and quality of education are in
                        par with International Schools. The Gardens and the
                        Greens in the campus will prove that he was a
                        Aesthetic. A single man with multi qualities established
                        this institution through which thousands of students are
                        receiving quality education. Thanks and honor to this
                        great personality our beloved Chairman Shri A
                        KRISHNAPPA.
                      </p>
                    </div>
                  </div>
                </>
              ) : slug === "principals-message" ? (
                <div className="ip-prose-stack ip-scroll-prose">
                  {[
                    "Mrs. Asha A M.A., M.Ed. — Principal, S.E.A Primary & Higher Secondary School",
                    "Golden Educationist of India Award 2013",
                    "Indo International Shikshan Rathan Award 2018",
                    "S.E.A Primary & Higher Secondary School is commemorating Silver Jubilee in 2025. On this special year we reflect on the countless memories, achievements and successes that have made our school the vibrant community.",
                    "Our school is a part of the larger community that values kindness, empathy, social-emotional learning, character development and academic achievement.",
                    "As the Principal, I am committed to being approachable and responsive to the needs of our school community.",
                    "I believe that parent-teacher-student partnership and management support are essential for student success.",
                    "As we work together to achieve success let us remember that team work, communication and mutual respect are also very much essential.",
                    "We work together and witness many more years of inspiring minds and shaping futures !",
                  ].map((p, idx) => (
                    <div key={idx} className="ip-prose-card">
                      <p>{p}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="ip-prose-stack">
                  {paragraphs.map((p, idx) => (
                    <div key={idx} className="ip-prose-card">
                      <p>{p}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="pt-2 flex flex-wrap gap-3">
                <a href={url("about-us")} className="ip-btn ip-btn-blue">
                  About S.E.A. School
                </a>
                <a href={url("core-team")} className="ip-btn ip-btn-outline">
                  Meet leadership team
                </a>
              </div>
            </div>
          </InnerReveal>
        </div>
      </InnerSection>

      <InnerSection tone="sky">
        <InnerHighlightQuote quote={highlightQuote} author={person.name} />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Guiding principles"
          title="Leadership"
          accent="commitments"
        />
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: GraduationCap,
              title: "Academic excellence",
              text: "Strengthening conceptual clarity and continuous assessment from Nursery through Class 10.",
              href: url("curriculam"),
              tone: "blue",
            },
            {
              icon: ShieldCheck,
              title: "Safe & caring campus",
              text: "Fostering mutual respect, approachable leadership, and strong parent-teacher partnership.",
              href: url("about-us"),
              tone: "red",
            },
            {
              icon: Sparkles,
              title: "Holistic growth",
              text: "Encouraging sports, Atal Tinkering Lab, NCC, Scouts & Guides, and cultural expression.",
              href: url("activities"),
              tone: "gold",
            },
          ]}
        />
      </InnerSection>
    </>
  );
}

export function PeopleDirectoryPage({ teachers }: { teachers: boolean }) {
  const count = teachers
    ? school["our-teachers"].length
    : school["core-team"].length;
  return (
    <>
      <InnerHero
        variant="brand"
        group="About Us"
        title={teachers ? "Our Teachers" : "Management & Core Team"}
        summary={
          teachers
            ? "Dedicated educators who guide, mentor, and inspire every learner across Nursery to Class 10."
            : "The governing leadership guiding S.E.A. Primary and Higher Secondary School."
        }
        eyebrow={teachers ? "Faculty Directory" : "School Governance"}
        badges={[
          `${count} ${teachers ? "Dedicated Educators" : "Leadership Members"}`,
          "K.R. Puram Campus",
        ]}
      />

      <InnerSection tone="sky">
        <InnerSplit
          photoId={teachers ? 330 : 325}
          photoAlt={
            teachers
              ? "Teachers guiding students in the classroom"
              : "S.E.A. School campus"
          }
          eyebrow={teachers ? "Teaching philosophy" : "Institutional stewardship"}
          title={
            teachers
              ? "Educators who make"
              : "Committed to"
          }
          accent={teachers ? "learning personal." : "every student's future."}
          paragraphs={
            teachers
              ? [
                  "Our faculty combines subject mastery with patient, individual attention so every student feels encouraged to ask questions and grow.",
                  "Through continuous assessment and close parent communication, teachers support both academic progress and character formation.",
                  "From Early Years foundational play to Class 10 Board preparation, our educators mentor students across classrooms, labs, and co-curricular clubs.",
                ]
              : [
                  "Led by our Chairperson, Secretary, CEO, and governing board, S.E.A. School carries forward Shri A. Krishnappa's founding mission from 2001.",
                  "Our management team works closely with the Principal and faculty to maintain strong academic standards and student-friendly facilities.",
                  "Guided by transparent governance and long-term educational commitment, the team ensures every learner receives supportive resources.",
                ]
          }
          bullets={
            teachers
              ? [
                  "Qualified & experienced faculty across Nursery–Class 10",
                  "Continuous assessment and personalised feedback",
                  "Active mentoring in ATL, Science Labs & Sports",
                  "Regular parent-teacher partnership & guidance",
                ]
              : [
                  "Carrying forward Shri A. Krishnappa's 2001 vision",
                  "Dedicated investment in smart classrooms & labs",
                  "Student-centred policies and safe campus culture",
                  "Close collaboration with Principal and 65+ educators",
                ]
          }
          action={{
            label: teachers ? "Explore curriculum" : "Read Founder's message",
            href: url(teachers ? "curriculam" : "founders-message"),
            style: "blue",
          }}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Directory"
          title={teachers ? "Meet our" : "Meet our"}
          accent={teachers ? "faculty" : "leadership team"}
          subtitle="Search by name, qualification, or role."
        />
        <Team teachers={teachers} />
      </InnerSection>

      <InnerSection tone="navy">
        <InnerStatsBand
          stats={[
            { value: 2001, label: "Year Founded" },
            { value: 65, suffix: "+", label: "Dedicated Educators" },
            { value: 100, suffix: "%", label: "Student-Centred Mentoring" },
            { value: 25, suffix: " Yrs", label: "Silver Jubilee Legacy" },
          ]}
        />
      </InnerSection>
    </>
  );
}
