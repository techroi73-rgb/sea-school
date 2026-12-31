import {
  Activity,
  Award,
  BookOpen,
  Building2,
  Bus,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Layers,
  Library,
  Lightbulb,
  Palette,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { learning, news, pages, section } from "@/lib/content";
import { url } from "@/lib/identity";
import { Academics, NewsCard } from "@/components/Sections";
import { Album } from "@/components/Archive";
import {
  InnerFeatureGrid,
  InnerHero,
  InnerSection,
  InnerSectionHead,
  InnerSplit,
  InnerStatsBand,
  InnerTimeline,
} from "./InnerKit";
import {
  CompetencyHexDiagram,
  FocusCapDiagram,
  HolisticDiamondDiagram,
} from "./CurriculumDiagrams";
import { InnerReveal } from "./InnerMotion";

export function CurriculumPage() {
  return (
    <>
      <InnerHero
        variant="photographic"
        group="Academics"
        title={pages.curriculam.title}
        summary={pages.curriculam.summary}
        photoId={327}
        eyebrow="Karnataka State Board · NCERT"
        badges={["Competency-Based Learning", "Nursery to Class 10", "NEP-Aligned"]}
      />

      <InnerSection tone="white">
        <InnerSplit
          photoId={172}
          photoAlt="Students engaged in classroom learning"
          badge="NCERT & State Board"
          eyebrow="Academic approach"
          title="Building competence"
          accent="step by step."
          paragraphs={[
            "Students move progressively from remembering and understanding to applying, analysing, evaluating, and creating.",
            "Multilingual learning, sport, toys, and internship-style work with artisans connect lessons to daily life while nurturing citizenship, respect for elders, care for public property, and appreciation of Indian heritage.",
            "Teachers guide every student through structured NCERT texts for all core subjects and languages, with flexibility in subject choice in secondary classes and curriculum focused on core essentials.",
          ]}
          bullets={[
            "Strong foundation in languages and mathematics",
            "Activity-led science and environmental studies",
            "Continuous assessment and individual teacher feedback",
            "STEM, arts, and life skills integrated weekly",
          ]}
          action={{
            label: "Meet our teachers",
            href: url("our-teachers"),
            style: "blue",
          }}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="School curriculum"
          title="Competency Based"
          accent="Curriculum"
        />
        <div className="ip-split">
          <InnerReveal className="h-full">
            <div className="ip-split-col">
              <div className="ip-prose-card">
                <p>
                  Our Competency Based Curriculum develops higher-order thinking
                  skills systematically from foundational recall to original
                  creation.
                </p>
              </div>
              <ul className="ip-checklist">
                {[
                  "Create",
                  "Evaluate",
                  "Analyze",
                  "Apply",
                  "Understand",
                  "Remember",
                ].map((lvl, idx) => (
                  <li key={lvl}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 800,
                        background:
                          idx % 2 === 0 ? "var(--ip-blue)" : "var(--ip-red)",
                        color: "#ffffff",
                        flexShrink: 0,
                      }}
                    >
                      {6 - idx}
                    </span>
                    <span>{lvl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </InnerReveal>
          <InnerReveal delay={0.08} className="h-full">
            <div className="ip-split-col">
              <CompetencyHexDiagram />
            </div>
          </InnerReveal>
        </div>
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="All-round development"
          title="Holistic"
          accent="Curriculum"
        />
        <div className="ip-split reverse">
          <InnerReveal className="h-full">
            <div className="ip-split-col">
              <div className="ip-prose-card">
                <p>
                  Nine balanced learning domains connect core academics with
                  creative arts, values, leadership, and digital literacy.
                </p>
              </div>
              <ul className="ip-checklist">
                {[
                  "Languages",
                  "Social and Environmental Sciences",
                  "Sciences",
                  "Mathematics",
                  "Performing Arts",
                  "Visual Arts",
                  "Value based Education",
                  "Leadership",
                  "ICT",
                ].map((subj) => (
                  <li key={subj}>
                    <BookOpen />
                    <span>{subj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </InnerReveal>
          <InnerReveal delay={0.08} className="h-full">
            <div className="ip-split-col">
              <HolisticDiamondDiagram />
            </div>
          </InnerReveal>
        </div>
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="NEP priorities"
          title="Focus Areas"
          accent="for Schools"
        />
        <div className="ip-split">
          <InnerReveal className="h-full">
            <div className="ip-split-col">
              <ul className="ip-checklist" style={{ marginTop: 0 }}>
                {[
                  "Competency based education",
                  "Flexibility in choice of subjects in secondary classes",
                  "Reduction of curriculum to core essentials",
                  "Multilingualism",
                  "Integrating knowledge of India",
                  "Teaching life skills, citizenship, appreciation of national heritage, respect for public property, taking care of elders, spirit of service",
                  "Integration of toys, sports and physical education",
                  "Internship with artisans for skill development",
                ].map((item) => (
                  <li key={item}>
                    <GraduationCap />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </InnerReveal>
          <InnerReveal delay={0.08} className="h-full">
            <div className="ip-split-col">
              <FocusCapDiagram />
            </div>
          </InnerReveal>
        </div>
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Core disciplines"
          title="Five areas of"
          accent="learning"
        />
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: BookOpen,
              title: "Languages & Mathematics",
              text: "Fluent communication, reading comprehension, and logical problem-solving using NCERT textbooks.",
              tone: "blue",
            },
            {
              icon: FlaskConical,
              title: "Natural & Social Sciences",
              text: "Inquiry-based exploration of physics, chemistry, biology, history, and civic responsibility.",
              href: url("science-Lab"),
              tone: "red",
            },
            {
              icon: Cpu,
              title: "ICT & Atal Tinkering Lab",
              text: "Hands-on STEM robotics, coding fundamentals, and working science models.",
              href: url("atal"),
              tone: "gold",
            },
            {
              icon: Palette,
              title: "Visual & Performing Arts",
              text: "Music, dance, drawing, and cultural expression that build creativity and confidence.",
              href: url("activities"),
              tone: "blue",
            },
            {
              icon: Activity,
              title: "Health, Sports & Life Skills",
              text: "Physical education, teamwork, values, and leadership through sports and service clubs.",
              href: url("sports"),
              tone: "red",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Pedagogy & methods"
          title="How students learn"
          accent="at S.E.A. School"
          subtitle="A structured, student-centred approach from foundational literacy to Class 10 board readiness."
        />
        <InnerTimeline
          steps={[
            {
              tag: "01 · Concept",
              title: "Concept Clarity",
              text: "Lessons begin with clear explanations, visual aids, and real-world examples so every learner grasps the why.",
            },
            {
              tag: "02 · Practice",
              title: "Hands-On Inquiry",
              text: "Science experiments, Atal Tinkering Lab models, and classroom activities turn theory into practical understanding.",
            },
            {
              tag: "03 · Feedback",
              title: "Continuous Assessment",
              text: "Regular classwork checks, unit reviews, and supportive teacher feedback keep progress steady all year.",
            },
            {
              tag: "04 · Growth",
              title: "Holistic Balance",
              text: "Sports, reading hours, arts, NCC, and Scouts & Guides nurture confidence, discipline, and teamwork.",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSplit
          reverse
          photoId={328}
          photoAlt="Students reading in the school library"
          badge="Continuous Mentoring"
          eyebrow="Assessment & support"
          title="Supporting every"
          accent="learner's pace."
          paragraphs={[
            "Assessment at S.E.A. School goes beyond term-end marks. Teachers observe classroom participation, notebooks, project models, and oral comprehension to identify strengths early.",
            "Through regular parent-teacher interactions, families receive clear updates on academic progress, attendance, and areas where extra encouragement helps.",
            "Reading periods in the library, practical demonstrations in the Science Lab, and guided STEM workshops reinforce classroom learning every week.",
          ]}
          bullets={[
            "Regular parent-teacher progress reviews",
            "Guided remedial & doubt-clearing support",
            "Library reading & project research hours",
            "Balanced co-curricular & sports timetable",
          ]}
          facts={[
            { value: "75% Min.", label: "Exam Attendance Standard" },
            { value: "NCERT", label: "Core Textbook Framework" },
            { value: "ATL + Labs", label: "Weekly Practical Sessions" },
            { value: "3 Stages", label: "Early Years to Class 10" },
          ]}
          action={{
            label: "View school policies",
            href: url("school-policies"),
            style: "outline",
          }}
        />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Academic enrichment"
          title="Beyond textbooks:"
          accent="labs, reading & mentoring"
        />
        <InnerFeatureGrid
          cols={3}
          items={[
            {
              icon: Library,
              title: "Library & Reading Culture",
              text: "Curated storybooks, reference volumes, and quiet study periods build strong language and comprehension skills.",
              href: url("library"),
              tone: "blue",
            },
            {
              icon: FlaskConical,
              title: "Practical Science & ATL",
              text: "Hands-on experiments and Atal Tinkering Lab robotics help students test ideas and build working models.",
              href: url("atal"),
              tone: "red",
            },
            {
              icon: GraduationCap,
              title: "SSLC Board Preparation",
              text: "Structured revision, model papers, and individual teacher mentoring prepare Class 10 students with confidence.",
              href: url("achievements"),
              tone: "gold",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Academic progression"
          title="Stages of"
          accent="schooling"
        />
        <Academics />
      </InnerSection>

      <InnerSection tone="navy">
        <InnerStatsBand
          stats={[
            { value: 3, label: "Structured Learning Stages" },
            { value: 65, suffix: "+", label: "Dedicated Educators" },
            { value: 100, suffix: "%", label: "NCERT Text Alignment" },
            { value: 10, label: "Classes (Nursery to 10)" },
          ]}
        />
      </InnerSection>
    </>
  );
}

export function StagePage({
  stage,
}: {
  stage: (typeof learning.stages)[number];
}) {
  const stageHighlights: Record<
    string,
    { badges: string[]; pillars: { title: string; text: string }[] }
  > = {
    "early-years": {
      badges: ["Nursery · LKG · UKG", "Play-Based Discovery", "Caring Mentors"],
      pillars: [
        {
          title: "Curiosity & Play",
          text: "Guided play, storytelling, and sensory activities spark early language and number sense.",
        },
        {
          title: "Social Confidence",
          text: "Small-group routines help young children share, express feelings, and feel at home.",
        },
        {
          title: "Motor & Creative Skills",
          text: "Art, music, outdoor movement, and rhythm build coordination and joy in learning.",
        },
      ],
    },
    primary: {
      badges: ["Classes 1 to 5", "NCERT Foundation", "Activity-Based Learning"],
      pillars: [
        {
          title: "Core Literacy & Numeracy",
          text: "Structured reading, writing, and mathematical reasoning taught with patience and clarity.",
        },
        {
          title: "Hands-on Exploration",
          text: "Working models, library reading hours, and project work make concepts concrete.",
        },
        {
          title: "Values & Teamwork",
          text: "Classroom responsibilities, sports, and cultural assemblies nurture empathy and confidence.",
        },
      ],
    },
    secondary: {
      badges: ["Classes 6 to 10", "Karnataka State Board", "ATL & Labs"],
      pillars: [
        {
          title: "Board Exam Readiness",
          text: "Conceptual depth, regular assessments, and focused teacher mentoring for Class 10 success.",
        },
        {
          title: "Lab & STEM Inquiry",
          text: "Dedicated Science Labs and Atal Tinkering Lab connect theory with real experimentation.",
        },
        {
          title: "Leadership & Service",
          text: "NCC, Scouts & Guides, and inter-school competitions develop disciplined young citizens.",
        },
      ],
    },
  };

  const info = stageHighlights[stage.slug] ?? stageHighlights.primary;

  return (
    <>
      <InnerHero
        variant="split"
        group="Academics"
        title={stage.title}
        summary={stage.summary}
        photoId={stage.image}
        eyebrow="Academic Stage"
        badges={info.badges}
        actions={
          <a href={url("admission-enquiry")} className="ip-btn ip-btn-blue">
            Enquire for admission
          </a>
        }
      />

      <InnerSection tone="white">
        <InnerSplit
          photoId={stage.image}
          photoAlt={stage.title}
          eyebrow="Curriculum focus"
          title={stage.summary}
          paragraphs={[
            stage.description,
            "Our teachers combine Karnataka State Board standards with NCERT textbooks and continuous assessment so every learner progresses with confidence.",
            "Balanced daily routines bring together classroom inquiry, reading, physical education, and creative expression.",
          ]}
          bullets={[
            ...info.pillars.map((p) => p.title),
            "Supportive mentoring & regular parent updates",
          ]}
          action={{
            label: "View school policies & age criteria",
            href: url("school-policies"),
            style: "outline",
          }}
        />
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="What students experience"
          title="Key pillars of"
          accent={stage.title}
        />
        <InnerFeatureGrid
          cols={3}
          items={[
            { icon: BookOpen, ...info.pillars[0], tone: "blue" },
            { icon: Lightbulb, ...info.pillars[1], tone: "red" },
            { icon: Users, ...info.pillars[2], tone: "gold" },
          ]}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Learning rhythm"
          title="Inside the"
          accent={`${stage.title} classroom`}
        />
        <InnerTimeline
          steps={[
            {
              tag: "01 · Morning",
              title: "Core Languages & Maths",
              text: "Focused interactive sessions building reading fluency, writing clarity, and numerical reasoning.",
            },
            {
              tag: "02 · Inquiry",
              title: "Science & Discovery",
              text: "Activity-led exploration, models, and guided observation matched to the age group.",
            },
            {
              tag: "03 · Expression",
              title: "Library, Arts & Play",
              text: "Storytelling, library reading, creative arts, and outdoor sports for balanced daily energy.",
            },
            {
              tag: "04 · Review",
              title: "Continuous Mentoring",
              text: "Caring teacher check-ins and regular parent updates to celebrate growth and support every child.",
            },
          ]}
        />
      </InnerSection>

      <InnerSection tone="cream">
        <InnerSplit
          reverse
          photoId={172}
          photoAlt={`${stage.title} classroom mentoring`}
          badge="Personalised Attention"
          eyebrow="Support & assessment"
          title="Growing with"
          accent="confidence every term."
          paragraphs={[
            `In ${stage.title}, teachers pace lessons thoughtfully so every student builds genuine understanding rather than rote memorisation.`,
            "Regular class activities, notebook feedback, and parent-teacher meetings keep families closely involved in their child's progress.",
            "Access to our K.R. Puram library, laboratories, Atal Tinkering Lab, and sports grounds enriches every week of the academic calendar.",
          ]}
          bullets={[
            "Continuous & comprehensive evaluation",
            "Regular parent-teacher communication",
            "Hands-on activities & reading hours",
            "Safe, encouraging classroom culture",
          ]}
          action={{
            label: "Explore full curriculum",
            href: url("curriculam"),
            style: "blue",
          }}
        />
      </InnerSection>

      <InnerSection tone="white">
        <InnerSectionHead
          eyebrow="Continue the journey"
          title="All academic"
          accent="stages"
        />
        <Academics />
      </InnerSection>
    </>
  );
}

const FACILITY_META: Record<
  string,
  {
    eyebrow: string;
    badges: string[];
    extraParagraph: string;
    facts: { value: string; label: string }[];
    features: { title: string; text: string }[];
  }
> = {
  atal: {
    eyebrow: "STEM & Robotics · Est. Oct 2019",
    badges: ["NITI Aayog ATL", "Inaugurated Oct 2019", "STEM Methodology"],
    extraParagraph:
      "Set up under NITI Aayog's Atal Innovation Mission (launched 2016 across 8,706 labs in India with collaborators like Dell, ISRO, and Business Sweden), S.E.A.'s exclusive Atal Tinkering Lab was inaugurated in October 2019. Students enthusiastically build projects with machines, tools, and sensors and compete in ATAL events.",
    facts: [
      { value: "Oct 2019", label: "S.E.A. ATL Lab Inaugurated" },
      { value: "STEM", label: "Science, Tech, Engg & Math" },
      { value: "8,706 Labs", label: "NITI Aayog National Network" },
      { value: "Dell · ISRO", label: "Program Collaborators" },
    ],
    features: [
      {
        title: "Design Thinking",
        text: "Students identify real-world societal problems and prototype practical solutions.",
      },
      {
        title: "Robotics & Electronics",
        text: "Sensors, circuits, and beginner robotics kits build engineering intuition.",
      },
      {
        title: "ATAL Events & Competitions",
        text: "Mentors guide students in science exhibitions and national ATAL challenges.",
      },
    ],
  },
  infrastructure: {
    eyebrow: "Campus & Classrooms",
    badges: ["K.R. Puram Campus", "2,000-Seat Auditorium", "Computer & Science Labs"],
    extraParagraph:
      "Our campus features a lush green garden, large well-ventilated classrooms, modernized computer lab with internet facilities, well-equipped science laboratories, a stocked library with browsing sections, a huge playground with a dedicated Pre-Primary play area, and a sophisticated 2,000-seat multipurpose auditorium.",
    facts: [
      { value: "2,000 Seats", label: "Multipurpose Auditorium" },
      { value: "Internet Lab", label: "Modernized Computer Lab" },
      { value: "Pre-Primary", label: "Dedicated Play Area" },
      { value: "Lush Green", label: "Garden & Campus Grounds" },
    ],
    features: [
      {
        title: "Spacious Classrooms & Labs",
        text: "Large, well-ventilated classrooms paired with modernized computer and science labs.",
      },
      {
        title: "Library & Auditorium",
        text: "Stocked library with internet browsing and a sophisticated auditorium for school events.",
      },
      {
        title: "Playground & Pre-Primary Zone",
        text: "Lush green gardens, full-fledged sports grounds, and a dedicated play area for young learners.",
      },
    ],
  },
  library: {
    eyebrow: "Reading & Research",
    badges: ["10,000+ Collections", "10 Yrs Question Papers", "Educational Films"],
    extraParagraph:
      "Our library is a storehouse of 10,000 collections including periodicals, journals, newspapers, reference materials, and 10 previous years' question papers. We also screen educational films for students in the library to enrich classroom learning.",
    facts: [
      { value: "10,000+", label: "Books, Journals & Periodicals" },
      { value: "10 Years", label: "Previous Question Papers" },
      { value: "Internet", label: "Browsing & Reference Section" },
      { value: "Edu Films", label: "Student Film Screenings" },
    ],
    features: [
      {
        title: "10,000+ Books & Periodicals",
        text: "Storybooks, journals, newspapers, and reference materials across all grades.",
      },
      {
        title: "10 Years Question Papers",
        text: "Archived previous years' question papers and quiet study tables for exam prep.",
      },
      {
        title: "Educational Film Screenings",
        text: "Visual learning sessions and internet browsing to support project research.",
      },
    ],
  },
  "science-Lab": {
    eyebrow: "Practical Science",
    badges: ["Experimental Study", "Testing & Research", "Modern Infrastructure"],
    extraParagraph:
      "We have a well-equipped laboratory for experimental study in science, supporting testing, analysis, and research. Modern infrastructure gives students hands-on opportunity for experimentation, observation, and practical reinforcement of NCERT science concepts.",
    facts: [
      { value: "3 Sciences", label: "Physics, Chemistry & Biology" },
      { value: "Hands-On", label: "Experimentation & Analysis" },
      { value: "Modern Gear", label: "Apparatus & Working Models" },
      { value: "NCERT", label: "Board Practical Readiness" },
    ],
    features: [
      {
        title: "Testing & Analysis",
        text: "Modern apparatus and models for physics, chemistry, and biology demonstrations.",
      },
      {
        title: "Observation & Practice",
        text: "Teachers guide students step-by-step from hypothesis to experimental observation.",
      },
      {
        title: "Board Exam Readiness",
        text: "Practical reinforcement of core NCERT science concepts for secondary classes.",
      },
    ],
  },
  transportation: {
    eyebrow: "Safe Commute · 40 Vehicles",
    badges: ["35 Buses + 5 Mini Vehicles", "40 Drivers & 40 Lady Helpers", "Workers Day · Feb 14"],
    extraParagraph:
      "S.E.A.'s transport fleet comprises 35 buses and 5 mini vehicles staffed by 40 drivers and 40 lady helpers to assist children. Managed by Transport Manager Mr. Subramani, the team attends periodic 'Safe Driving' workshops, and celebrates Workers Day every 14th February with Road Transport Officers, games, and prizes.",
    facts: [
      { value: "35 + 5", label: "Buses & Mini Vehicles" },
      { value: "40 + 40", label: "Drivers & Lady Helpers" },
      { value: "Mr. Subramani", label: "Transport Manager" },
      { value: "14th Feb", label: "Annual Workers Day & RTO Meet" },
    ],
    features: [
      {
        title: "35 Buses & 5 Mini Vehicles",
        text: "Safe, punctual pick-up and drop-off across K.R. Puram and surrounding neighbourhoods.",
      },
      {
        title: "40 Drivers & 40 Lady Helpers",
        text: "Attentive lady helpers on board to assist young students during travel.",
      },
      {
        title: "Safe Driving Workshops",
        text: "Periodic orientation workshops led by Transport Manager Mr. Subramani and RTO officers.",
      },
    ],
  },
  sports: {
    eyebrow: "Athletics & Wellbeing",
    badges: ["2,000-Seat Auditorium", "Outdoor Courts & Grounds", "Campus Gym"],
    extraParagraph:
      "Designed by Founder Chairman Shri A. Krishnappa, a sportsman himself, our campus provides world-class indoor and outdoor sports facilities: badminton court, basketball court, cricket ground, football ground, a campus gym, and a 2,000-seat multipurpose auditorium for indoor basketball, table tennis, chess, carrom, and snooker.",
    facts: [
      { value: "2,000 Seats", label: "Indoor Sports Auditorium" },
      { value: "4+ Fields", label: "Cricket, Football, Basketball, Badminton" },
      { value: "Indoor Games", label: "Table Tennis, Chess, Carrom, Snooker" },
      { value: "Campus Gym", label: "Fitness & Experienced Coaches" },
    ],
    features: [
      {
        title: "Outdoor Courts & Grounds",
        text: "Dedicated badminton court, basketball court, cricket ground, and football ground.",
      },
      {
        title: "2,000-Seat Indoor Auditorium",
        text: "Indoor basketball, table tennis, chess, carrom, and snooker facilities.",
      },
      {
        title: "Campus Gym & Coaching",
        text: "Fitness gym and experienced coaches preparing students for annual and inter-school meets.",
      },
    ],
  },
  ncc: {
    eyebrow: "National Cadet Corps · Est. 21 Aug 2006",
    badges: ["Inaugurated 21 Aug 2006", "ANO Mr. Alphonse Nathan", "Discipline & Service"],
    extraParagraph:
      "NCC at S.E.A. School was inaugurated on 21st August 2006 by Col. Benz K Jacob, Wg. Cdr. UKK Pandit, and Founder Chairman Shri A. Krishnappa. Today, the unit continues to train disciplined, service-minded cadets under the leadership of ANO Mr. Alphonse Nathan.",
    facts: [
      { value: "21 Aug 2006", label: "Unit Inaugurated" },
      { value: "Mr. A. Nathan", label: "Associate NCC Officer (ANO)" },
      { value: "Annual Camps", label: "Combined Training & Drill" },
      { value: "Civic Duty", label: "Leadership & Nation Building" },
    ],
    features: [
      {
        title: "Drill & Parade",
        text: "Building posture, focus, teamwork, and pride in uniform since 2006.",
      },
      {
        title: "Leadership under ANO",
        text: "Guided by ANO Mr. Alphonse Nathan through camps and institutional parades.",
      },
      {
        title: "Community & National Service",
        text: "Participating in social awareness, environmental drives, and civic outreach.",
      },
    ],
  },
  "scouts-guides": {
    eyebrow: "Service & Character · Est. 2005",
    badges: ["Inaugurated 2005", "Community Service", "Outdoor Skills"],
    extraParagraph:
      "S.E.A. Scouts and Guides was inaugurated in 2005. The unit helps children serve the community and nation through practical outdoor skills, campcraft, first aid, and civic responsibility.",
    facts: [
      { value: "Est. 2005", label: "Unit Inaugurated" },
      { value: "Campcraft", label: "Knots, First Aid & Outdoor Skills" },
      { value: "Service", label: "Community & Campus Duties" },
      { value: "Every Tuesday", label: "Dedicated Uniform & Training" },
    ],
    features: [
      {
        title: "Practical Life Skills",
        text: "First aid, knots, campcraft, and collaborative problem-solving.",
      },
      {
        title: "Service Mindset",
        text: "Helping at school events and neighbourhood awareness initiatives.",
      },
      {
        title: "Values in Action",
        text: "Living honesty, kindness, and responsibility since 2005.",
      },
    ],
  },
  activities: {
    eyebrow: "Co-Curricular Life",
    badges: ["Bharathanatyam & Dance", "Yoga & Karate", "Music & Clubs"],
    extraParagraph:
      "Beyond academics, S.E.A. School offers structured co-curricular training including Bharathanatyam, Western Dance, Yoga, Karate, Abacus, Tabala, Keyboard, and Robotic Workshops so every student discovers their creative and physical strengths.",
    facts: [
      { value: "Dance", label: "Bharathanatyam & Western" },
      { value: "Wellness", label: "Yoga & Karate Training" },
      { value: "Music", label: "Tabala & Keyboard" },
      { value: "Skill Clubs", label: "Abacus & Robotic Workshop" },
    ],
    features: [
      {
        title: "Bharathanatyam & Western Dance",
        text: "Classical and contemporary dance training for cultural celebrations and stage confidence.",
      },
      {
        title: "Yoga & Karate",
        text: "Mindfulness, flexibility, self-defence, and physical discipline.",
      },
      {
        title: "Music, Abacus & Clubs",
        text: "Tabala, Keyboard, Abacus, and literary clubs helping every child shine.",
      },
    ],
  },
};

export function FacilityAndLifePage({ slug }: { slug: keyof typeof learning.facilities }) {
  const details = learning.facilities[slug];
  const meta = FACILITY_META[slug] ?? FACILITY_META.activities;
  const page = pages[slug];

  const iconMap: Record<string, typeof Building2> = {
    atal: Cpu,
    infrastructure: Building2,
    library: Library,
    "science-Lab": FlaskConical,
    transportation: Bus,
    sports: Trophy,
    ncc: Shield,
    "scouts-guides": Compass,
    activities: Palette,
  };
  const MainIcon = iconMap[slug] ?? Sparkles;

  return (
    <>
      <InnerHero
        variant="photographic"
        group={section(slug)}
        title={page.title}
        summary={page.summary}
        photoId={details.photos[0]}
        eyebrow={meta.eyebrow}
        badges={meta.badges}
      />

      <InnerSection tone="white">
        {slug === "atal" ? (
          <InnerSplit
            photoId={details.photos[0]}
            photoAlt={page.title}
            badge="ATL-ATAL Innovation Mission · Inaugurated Oct 2019"
            eyebrow="ATL-ATAL Innovation Mission / ATAL Tinkering Lab"
            title="ATL-ATAL Innovation Mission /"
            accent="ATAL Tinkering Lab"
            paragraphs={[
              "ATL is a workshop with kids with their wonderful ideas to do projects with machines, tools and equipment. ATL is currently available in 202 schools with mentors.",
              "This program was set up by NITI Aayog in the year 2016. In total there are 8,706 laboratories all over India. The purpose of these labs was to provide activity based learning in identified schools across the country where young minds can give shape to their ideas for societal problems. ATL also collaborated with companies like Dell, ISRO, and Business Sweden etc. In Labs we use STEM method of learning i.e. Science, Technology, Engineering and Math.",
              "Our Institution is also one of the associates of ATL-ATAL Innovation Mission / ATAL Tinkering Lab. Our exclusive laboratory was set up and inaugurated during October 2019 by our respected dignitaries: Prof. V N Rao (Director of SEA Group of Institution), Smt Poornima (CEO) MLA Hiriyur, Sri Srinivasa (Secretary), and Smt Asha (Principal).",
              "Since then our students with enthusiasm are attending the classes, and most of our students are participating in events and competitions organized by ATAL.",
              details.description,
            ]}
            bullets={[
              "Prof. V N Rao (Director of SEA Group of Institution)",
              "Smt Poornima (CEO) MLA Hiriyur",
              "Sri Srinivasa (Secretary)",
              "Smt Asha (Principal)",
            ]}
            facts={meta.facts}
            action={{
              label: "Enquire for admission",
              href: url("admission-enquiry"),
              style: "blue",
            }}
          />
        ) : (
          <InnerSplit
            photoId={details.photos[0]}
            photoAlt={page.title}
            badge={meta.eyebrow}
            eyebrow="Overview"
            title={page.title}
            accent="at S.E.A. School"
            paragraphs={[
              details.description,
              meta.extraParagraph,
              "Guided by experienced staff, students use these facilities regularly as part of their weekly academic and co-curricular timetable.",
            ]}
            facts={meta.facts}
            bullets={[
              ...meta.features.map((f) => f.title),
              "Integrated into weekly student learning",
            ]}
            action={{
              label: "Enquire for admission",
              href: url("admission-enquiry"),
              style: "blue",
            }}
          />
        )}
      </InnerSection>

      <InnerSection tone="sky">
        <InnerSectionHead
          eyebrow="Key highlights"
          title="What makes it"
          accent="meaningful"
        />
        <InnerFeatureGrid
          cols={3}
          items={[
            { icon: MainIcon, ...meta.features[0], tone: "blue" },
            { icon: HeartHandshake, ...meta.features[1], tone: "red" },
            { icon: GraduationCap, ...meta.features[2], tone: "gold" },
          ]}
        />
      </InnerSection>

      {details.photos.length > 1 && (
        <InnerSection tone="white">
          <InnerSectionHead
            eyebrow="Visual gallery"
            title={page.title}
            accent="in focus"
            subtitle="Click any photograph to view it full-screen."
          />
          <Album
            title={page.title}
            ids={details.photos.slice(1)}
            posters={slug === "atal"}
          />
        </InnerSection>
      )}

      {slug === "ncc" && (
        <InnerSection tone="cream">
          <InnerSectionHead
            eyebrow="Recent highlights"
            title="NCC"
            accent="in action"
          />
          <div className="grid3">
            {news.slice(1, 4).map((n) => (
              <NewsCard key={n.slug} story={n} />
            ))}
          </div>
        </InnerSection>
      )}
    </>
  );
}
