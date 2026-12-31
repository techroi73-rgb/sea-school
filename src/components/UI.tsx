import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { media, url } from "@/lib/identity";
import type { ReactNode } from "react";
export function Photo({
  id,
  alt = "",
  sizes = "(max-width: 700px) 100vw, 40vw",
  eager = false,
  quality = 90,
}: {
  id: number;
  alt?: string;
  sizes?: string;
  eager?: boolean;
  quality?: number;
}) {
  return (
    <Image
      src={media(id)}
      fill
      alt={alt}
      sizes={sizes}
      quality={quality}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className="object-cover"
    />
  );
}
export function Action({
  to = "admission-enquiry",
  children = "Admission Enquiry",
  style = "primary",
}: {
  to?: string;
  children?: ReactNode;
  style?: string;
}) {
  return (
    <a className={`action ${style}`} href={url(to)}>
      {children}
      {style === "text" ? <ArrowRight /> : <ArrowUpRight />}
    </a>
  );
}
export function Heading({
  label,
  title,
  to,
  more,
}: {
  label: string;
  title: ReactNode;
  to?: string;
  more?: string;
}) {
  return (
    <div className="heading flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>{title}</h2>
      </div>
      {to && (
        <Action to={to} style="text">
          {more}
        </Action>
      )}
    </div>
  );
}
export function ArrowLink({ slug, title }: { slug: string; title: string }) {
  return (
    <a className="rowlink" href={url(slug)}>
      {title}
      <ArrowUpRight />
    </a>
  );
}
export function Tile({
  id,
  title,
  slug,
  description,
}: {
  id: number;
  title: string;
  slug: string;
  description?: string;
}) {
  return (
    <a href={url(slug)} className="tile group">
      <div className="crop">
        <Photo id={id} alt={title} sizes="(max-width:700px) 90vw, 32vw" />
      </div>
      <h3 className="flex justify-between gap-3 items-center">
        {title}
        <ArrowUpRight />
      </h3>
      {description && <p>{description}</p>}
    </a>
  );
}
