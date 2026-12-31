import type { ReactNode } from "react";
import { HeaderQuickLinks } from "./HeaderQuickLinks";
import { Photo } from "./UI";
export function MobileNavigation({ children }: { children: ReactNode }) {
  return (
    <div className="menu-layout">
      <div className="menu-photo">
        <Photo
          id={605}
          alt="The tree-lined path to the school campus"
          sizes="(min-width:1024px) 50vw, 100vw"
          eager
        />
      </div>
      <div className="menu-body">
        {children}
        <div className="compact-contacts">
          <HeaderQuickLinks />
        </div>
      </div>
    </div>
  );
}
