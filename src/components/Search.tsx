"use client";
import { useState, Children, type ReactNode } from "react";
import { Search } from "lucide-react";
export function Directory({
  keywords,
  children,
  what,
  style,
}: {
  keywords: string[];
  children: ReactNode;
  what: string;
  style: string;
}) {
  const [query, setQuery] = useState("");
  const items = Children.toArray(children).filter((_, i) =>
    keywords[i].toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div>
      <label className="search flex items-center gap-4">
        <Search />
        <input
          aria-label={what}
          type="search"
          value={query}
          placeholder={what}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {items.length ? (
        <div className={style}>{items}</div>
      ) : (
        <p role="status">No matches found. Try a different search.</p>
      )}
    </div>
  );
}
