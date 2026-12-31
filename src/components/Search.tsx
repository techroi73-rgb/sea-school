"use client";
import { useState, Children, type ReactNode } from "react";
import { Search, Plus } from "lucide-react";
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
  const [query, setQuery] = useState(""),
    [limit, setLimit] = useState(18);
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
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(18);
          }}
        />
      </label>
      {items.length ? (
        <div className={style}>{items.slice(0, limit)}</div>
      ) : (
        <p role="status">No matches found. Try a different search.</p>
      )}
      {items.length > limit && (
        <button
          className="action light mx-auto mt-6"
          onClick={() => setLimit((n) => n + 18)}
        >
          Show more <Plus />
        </button>
      )}
    </div>
  );
}
