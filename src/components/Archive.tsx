import { Gallery } from "./Gallery";
import { Action, Photo, Heading } from "./UI";
import { Directory } from "./Search";
import { NewsCard, EventCards } from "./Sections";
import { Table } from "./Admissions";
import { school, news, type Story } from "@/lib/content";
import { origin, film } from "@/lib/identity";
import { ArrowUpRight } from "lucide-react";

export function Album({
  ids,
  title,
  posters = false,
}: {
  ids: number[];
  title: string;
  posters?: boolean;
}) {
  return (
    <Gallery
      posters={posters}
      items={ids.map((id, i) => ({
        id,
        category: title,
        alt: title + " · photograph " + (i + 1),
      }))}
    />
  );
}
export function Videos({
  videos = [film, ...school.video],
}: {
  videos?: string[];
}) {
  return (
    <div className="videos grid sm:grid-cols-2 gap-6">
      {videos.map((v, i) => (
        <div key={v + i}>
          <iframe
            src={v}
            title={"School video " + (i + 1)}
            allowFullScreen
            loading="lazy"
          />
          <a href={v.replace("embed/", "watch?v=")}>
            Watch on YouTube <ArrowUpRight />
          </a>
        </div>
      ))}
    </div>
  );
}
export function Report({ article }: { article: Story }) {
  return (
    <article className="report">
      <div className="reading prose">
        {article.text.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <Album
        ids={article.photos.length ? article.photos : [article.img]}
        title={article.title}
      />
      {article.videos.length > 0 && <Videos videos={article.videos} />}
    </article>
  );
}
export function Archive() {
  return (
    <Directory
      what="Search news by topic or date"
      keywords={news.map((n) => n.title + " " + n.date + " " + n.text)}
      style="grid3"
    >
      {news.map((n) => (
        <NewsCard key={n.slug} story={n} />
      ))}
    </Directory>
  );
}
export function Events() {
  return (
    <>
      <div className="split">
        <div className="panel">
          <Heading label="Admissions open" title="2027–28" />
          <p className="mb-5">
            Contact the office for campus visit dates and upcoming events.
          </p>
          <Action />
        </div>
        <div>
          <h2>Calendar archive</h2>
          <Table
            head={["September 2025", "K.R. Puram campus"]}
            rows={[
              ["26 September", "Dussehra celebration"],
              ["26 September – 7 October", "First term vacation"],
            ]}
          />
        </div>
      </div>
      <EventCards />
    </>
  );
}
export function Magazines() {
  return (
    <div className="people magazines">
      {school.magazines.map((m) => (
        <a
          href={origin + "/" + encodeURI(m.path)}
          key={m.path}
          target="_blank"
          rel="noopener"
        >
          <div className="crop">
            <Photo
              id={m.image}
              alt={m.month + " magazine cover"}
              sizes="(max-width:700px) 45vw,22vw"
            />
          </div>
          <h2>
            {m.month} <ArrowUpRight />
          </h2>
        </a>
      ))}
    </div>
  );
}
export function Team({ teachers }: { teachers: boolean }) {
  const people = school[teachers ? "our-teachers" : "core-team"];
  return (
    <Directory
      what="Search by name"
      keywords={people.map((p) => p.name + " " + p.description)}
      style="people"
    >
      {people.map((p) => (
        <article key={p.image + p.name}>
          <div className="crop">
            <Photo
              id={p.image}
              alt={p.name}
              sizes="(max-width:700px) 45vw,22vw"
            />
          </div>
          <h2>{p.name}</h2>
          <p>{p.description}</p>
          {p.link && (
            <Action to={p.link.slice(0, -5)} style="text">
              View profile
            </Action>
          )}
        </article>
      ))}
    </Directory>
  );
}
export function Profile({ slug }: { slug: keyof typeof school.profiles }) {
  const person = school.profiles[slug];
  return (
    <div className="profile">
      <div>
        <div className="crop">
          <Photo id={person.image} alt={person.name} />
        </div>
        <h2>{person.name}</h2>
      </div>
      <article className="prose">
        {person.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {slug === "principals-message" && (
          <>
            <a href="mailto:principal@seaschool.in">principal@seaschool.in</a>
            <Action to="contact-us" style="text">
              Contact the school
            </Action>
          </>
        )}
      </article>
    </div>
  );
}
export function Testimonials({ alumni = false }: { alumni?: boolean }) {
  return (
    <div className="stories">
      {school[alumni ? "alumni-talks" : "students-testimonials"].map(
        (person) => (
          <article key={person.name}>
            <div className="crop">
              <Photo id={person.image} alt={person.name} sizes="150px" />
            </div>
            <div>
              <h2>{person.name}</h2>
              <blockquote>{person.description}</blockquote>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
