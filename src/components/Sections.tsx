import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  BookOpen,
  Users,
  PenTool,
  HeartHandshake,
  Clock,
  Quote,
  Medal,
} from "lucide-react";
import { pages, news, learning, type Story } from "@/lib/content";
import { name, url, years } from "@/lib/identity";
import { Photo, Heading, Tile, Action, ArrowLink } from "./UI";
import { Reveal } from "./Motion";
import { Contacts } from "./Shell";
import { Gallery } from "./Gallery";

export function Introduction({ full = false }: { full?: boolean }) {
  return (
    <div className="intro split">
      <div className="collage">
        <div>
          <Photo id={325} alt="Entrance to the school, framed by palms" />
        </div>
        <div>
          <Photo
            id={328}
            alt="Students browsing the library shelves"
            sizes="25vw"
          />
        </div>
        <span>
          <b>2001</b>Established
        </span>
      </div>
      <div>
        <Heading
          label="About our school"
          title={
            <>
              Rooted in values.
              <br />
              <em>Growing with purpose.</em>
            </>
          }
        />
        <p>
          Shri A. Krishnappa founded {name} in K.R. Puram, Bengaluru in 2001.
          His vision was for children from every economic background to have
          access to a good education.
        </p>
        <p>
          Our mission is to give every child individual attention, a strong
          academic foundation and room to discover their strengths in sport, the
          arts and community service.
        </p>
        {full ? (
          <Action to="founders-message" style="text">
            Meet our founder
          </Action>
        ) : (
          <Action to="about-us" style="text">
            Read more about us
          </Action>
        )}
      </div>
    </div>
  );
}
export function Academics() {
  return (
    <div className="grid3">
      {learning.stages.map((s, i) => (
        <Reveal key={s.slug} index={i}>
          <Tile
            slug={s.slug}
            id={[29, 327, 365][i]}
            title={s.title}
            description={s.summary}
          />
        </Reveal>
      ))}
    </div>
  );
}
export function Strengths() {
  return (
    <div className="strengths">
      {[
        {
          icon: Users,
          title: "Individual attention",
          text: "Teachers follow each child’s progress through continuous assessment.",
          slug: "our-teachers",
        },
        {
          icon: BookOpen,
          title: "A strong foundation",
          text: "NCERT textbooks support core subjects and languages across the State syllabus.",
          slug: "curriculam",
        },
        {
          icon: PenTool,
          title: "Hands-on learning",
          text: "Robotics workshops and working models bring science and maths to life.",
          slug: "atal",
        },
        {
          icon: HeartHandshake,
          title: "Service to others",
          text: "Scouts and Guides take on responsibilities in the community.",
          slug: "scouts-guides",
        },
      ].map(({ icon: Icon, title, text, slug }) => (
        <a href={url(slug)} key={slug}>
          <Icon />
          <h3>{title}</h3>
          <p>{text}</p>
        </a>
      ))}
    </div>
  );
}
export function Scenes({ campus = false }: { campus?: boolean }) {
  const places = campus
    ? [
        { id: 324, title: "Campus grounds", slug: "infrastructure" },
        { id: 364, title: "Science lab", slug: "science-Lab" },
        { id: 326, title: "Library", slug: "library" },
        { id: 322, title: "Sports facilities", slug: "sports" },
        { id: 626, title: "Transport", slug: "transportation" },
      ]
    : [
        {
          id: 377,
          title: "Dance and cultural celebrations",
          slug: "activities",
        },
        { id: 55, title: "Inter-house sports", slug: news[5].slug },
        { id: 351, title: "Cadet training", slug: "ncc" },
      ];
  return (
    <div className={campus ? "places campus" : "places"}>
      {places.map(({ id, title, slug }) => (
        <a href={url(slug)} key={slug}>
          <Photo id={id} alt={title} />
          <h3>
            {title}
            <ArrowUpRight />
          </h3>
        </a>
      ))}
    </div>
  );
}
export function Honours() {
  return (
    <div className="honours split">
      <div className="award">
        <Photo
          id={news[42].img}
          alt="National yoga competition recognition"
          sizes="(max-width: 720px) 80vw, 20vw"
        />
        <div>
          <Medal />
          <h3>National yoga competition</h3>
          <p>
            Class 3 student Mousam Manni placed fifth at the national
            competition in Kochi, Kerala.
          </p>
          <Action to={news[42].slug} style="text">
            Read the story
          </Action>
        </div>
      </div>
      <div>
        {years.map((slug) => (
          <ArrowLink key={slug} slug={slug} title={pages[slug].title} />
        ))}
      </div>
    </div>
  );
}
export function NewsCard({
  story: n,
  feature = false,
}: {
  story: Story;
  feature?: boolean;
}) {
  return (
    <a href={url(n.slug)} className="news-card">
      <div className="crop">
        <Photo id={n.img} alt={n.title} />
      </div>
      <div>
        <small>{n.date}</small>
        <h3>{n.title}</h3>
        {feature && <p>{n.text.split(". ")[0]}.</p>}
        <span>
          Read more <ArrowRight />
        </span>
      </div>
    </a>
  );
}
export function EventCards() {
  return (
    <div className="journal">
      {news.slice(0, 3).map((n, i) => (
        <NewsCard key={n.slug} story={n} feature={!i} />
      ))}
    </div>
  );
}
export function Moments() {
  return (
    <Gallery
      editorial
      items={[
        {
          id: 616,
          category: "Scouts & Guides",
          alt: "Guides caring for plants outdoors",
        },
        {
          id: 174,
          category: "Science",
          alt: "A student rocket model in the Atal Tinkering Lab",
        },
        { id: 620, category: "Sports", alt: "Students racing on the track" },
        { id: 309, category: "Arts", alt: "Bharatanatyam dancers in costume" },
        { id: 621, category: "Sports", alt: "Volleyball on campus" },
        {
          id: 615,
          category: "Scouts & Guides",
          alt: "Scouts planting saplings",
        },
        { id: 36, category: "Arts", alt: "Young artists showing their work" },
        {
          id: 58,
          category: "Science",
          alt: "Teacher demonstrating a science experiment",
        },
        { id: 14, category: "Arts", alt: "Student dance performance" },
      ]}
    />
  );
}
export function AdmissionsCTA() {
  return (
    <section className="apply">
      <div className="wrap split">
        <div>
          <Heading
            label="Admissions 2027–28"
            title="From Nursery to Class 10"
          />
          <Action style="gold" />
        </div>
        <div>
          <p>
            Enquire online, then visit the admissions office to register and
            collect a prospectus. Bring recent photographs and a self-attested
            copy of your child’s birth certificate.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <Action to="admission-procedure" style="text">
              Steps & documents
            </Action>
            <a href="tel:+917975365727">+91 79753 65727</a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Testimonial() {
  return (
    <div className="quote">
      <Quote />
      <blockquote>
        “I am blessed and proud to be a student of this school.”
      </blockquote>
      <div>
        <b>Ksheera Mohan</b>
        <Action to="students-testimonials" style="text">
          Student voices
        </Action>
      </div>
    </div>
  );
}
export function Visit({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "visit compact" : "split visit"}>
      <div>
        <Heading label="Contact us" title="Visit our school" />
        <Contacts />
        <p className="hours">
          <Clock /> Mon–Fri 8.30 am – 4 pm
          <br />
          Saturday 8.30 am – 1 pm
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Action />
          <a
            className="directions"
            href="https://maps.google.com/?q=SEA+Group+of+Institutions+KR+Puram+Bengaluru"
          >
            <MapPin /> Directions
          </a>
        </div>
      </div>
      <iframe
        title="School location in K.R. Puram"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7774.707014133547!2d77.70863772419465!3d13.013145963314512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11b22fffffff%3A0xa262baaa69bd5b2b!2sSEA%20GROUP%20OF%20INSTITUIONS!5e0!3m2!1sen!2sin!4v1644816774307!5m2!1sen!2sin"
        allowFullScreen
      />
    </div>
  );
}
