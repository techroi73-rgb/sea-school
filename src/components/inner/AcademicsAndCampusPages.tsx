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
            "Multilingual learning, sport, hands-on models, and collaborative projects connect classroom lessons to everyday life while nurturing citizenship and respect for heritage.",
            "Teachers guide every student through structured NCERT texts, regular assessments, and practical lab sessions from Nursery to Class 10.",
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
    features: { title: string; text: string }[];
  }
> = {
  atal: {
    eyebrow: "STEM & Robotics",
    badges: ["Hands-On Innovation", "3D & Electronics", "Working Models"],
    features: [
      {
        title: "Design Thinking",
        text: "Students identify real-world problems and prototype practical solutions.",
      },
      {
        title: "Robotics & Electronics",
        text: "Sensors, circuits, and beginner robotics kits build engineering intuition.",
      },
      {
        title: "Guided Workshops",
        text: "Dedicated mentors support science exhibitions and team innovation projects.",
      },
    ],
  },
  infrastructure: {
    eyebrow: "Campus & Classrooms",
    badges: ["K.R. Puram Campus", "Smart Classrooms", "Green Grounds"],
    features: [
      {
        title: "Bright Classrooms",
        text: "Well-ventilated, spacious classrooms equipped for interactive teaching.",
      },
      {
        title: "Dedicated Learning Spaces",
        text: "Purpose-built laboratories, library, auditorium, and activity zones.",
      },
      {
        title: "Clean & Safe Environment",
        text: "Maintained green surroundings designed for focused learning and play.",
      },
    ],
  },
  library: {
    eyebrow: "Reading & Research",
    badges: ["Reference Collection", "Quiet Study", "Reading Culture"],
    features: [
      {
        title: "Curated Books & Periodicals",
        text: "Storybooks, reference encyclopaedias, and subject guides across all grades.",
      },
      {
        title: "Guided Reading Hours",
        text: "Regular library periods encourage curiosity and independent reading habits.",
      },
      {
        title: "Academic Support",
        text: "Quiet tables for project research and exam preparation.",
      },
    ],
  },
  "science-Lab": {
    eyebrow: "Practical Science",
    badges: ["Physics · Chemistry · Biology", "Hands-On Experiments", "Safety First"],
    features: [
      {
        title: "Apparatus & Models",
        text: "Dedicated equipment for physics, chemistry, and biology demonstrations.",
      },
      {
        title: "Supervised Practicals",
        text: "Teachers guide students step-by-step from hypothesis to observation.",
      },
      {
        title: "Board Exam Preparation",
        text: "Practical reinforcement of core NCERT science concepts.",
      },
    ],
  },
  transportation: {
    eyebrow: "Safe Commute",
    badges: ["Scheduled Routes", "Trained Staff", "K.R. Puram & Surroundings"],
    features: [
      {
        title: "Planned Bus Routes",
        text: "Structured pick-up and drop-off points serving surrounding Bengaluru neighbourhoods.",
      },
      {
        title: "Supervised Travel",
        text: "Attentive transport staff supporting safe boarding and arrival.",
      },
      {
        title: "Office Coordination",
        text: "Route and timing enquiries handled directly through the school office.",
      },
    ],
  },
  sports: {
    eyebrow: "Athletics & Wellbeing",
    badges: ["Outdoor Grounds", "Team Spirit", "Annual Sports Meet"],
    features: [
      {
        title: "Track & Field",
        text: "Spacious outdoor grounds for athletics, relays, and physical fitness.",
      },
      {
        title: "Team Games",
        text: "Encouraging sportsmanship, resilience, and healthy competition.",
      },
      {
        title: "Inter-School Events",
        text: "Opportunities to represent S.E.A. School in zonal and district meets.",
      },
    ],
  },
  ncc: {
    eyebrow: "National Cadet Corps",
    badges: ["Discipline & Drill", "Civic Service", "Leadership"],
    features: [
      {
        title: "Drill & Parade",
        text: "Building posture, focus, teamwork, and pride in uniform.",
      },
      {
        title: "Community Outreach",
        text: "Participating in social awareness and civic service drives.",
      },
      {
        title: "Character Formation",
        text: "Developing self-reliance and leadership among secondary students.",
      },
    ],
  },
  "scouts-guides": {
    eyebrow: "Service & Character",
    badges: ["Community Service", "Outdoor Skills", "Teamwork"],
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
        text: "Living honesty, kindness, and responsibility every day.",
      },
    ],
  },
  activities: {
    eyebrow: "Co-Curricular Life",
    badges: ["Cultural Events", "Clubs & Arts", "Student Expression"],
    features: [
      {
        title: "Cultural Celebrations",
        text: "Festivals, annual day performances, and literary competitions.",
      },
      {
        title: "Creative Workshops",
        text: "Art, craft, debate, and stage opportunities for every grade.",
      },
      {
        title: "Confidence Building",
        text: "Helping every child discover their voice beyond textbooks.",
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
        <InnerSplit
          photoId={details.photos[0]}
          photoAlt={page.title}
          badge={meta.eyebrow}
          eyebrow="Overview"
          title={page.title}
          accent="at S.E.A. School"
          paragraphs={[
            details.description,
            "Every facility at our K.R. Puram campus is thoughtfully maintained so students learn safely, actively, and with curiosity.",
            "Guided by experienced staff, students use these spaces regularly as part of their weekly academic and co-curricular timetable.",
          ]}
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
