import type { ReactNode } from "react";
import styles from "./TabBar.module.css";
import { navLinks, tabBarCopy } from "../../i18n/content";

const ICONS: Record<string, ReactNode> = {
  home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4Z" />,
  projects: <path d="M4 5h7v6H4ZM13 5h7v6h-7ZM4 13h7v6H4ZM13 13h7v6h-7Z" />,
  experience: <path d="M4 8h16v11H4ZM9 8V5h6v3M4 13h16" />,
  contact: <path d="M4 6h16v12H4ZM4 7l8 6 8-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

const TABS = navLinks.filter((l) => ["projects", "experience", "contact"].includes(l.id));

function Tab({ id, label }: { id: string; label: string }) {
  return (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[id]}
      </svg>
      <span className={styles.label}>{label}</span>
    </>
  );
}

interface TabBarProps {
  current: string | null;
  menuOpen: boolean;
  onHome: () => void;
  onSelect: (id: string) => void;
  onMenu: () => void;
}

export function TabBar({ current, menuOpen, onHome, onSelect, onMenu }: TabBarProps) {
  return (
    <nav className={styles.bar} aria-label={tabBarCopy.label}>
      <button type="button" className={styles.tab} onClick={onHome} aria-current={current ? undefined : "location"}>
        <Tab id="home" label={tabBarCopy.home} />
      </button>
      {TABS.map((l) => (
        <button
          key={l.id}
          type="button"
          className={styles.tab}
          aria-current={current === l.id ? "location" : undefined}
          onClick={() => onSelect(l.id)}>
          <Tab id={l.id} label={l.label} />
        </button>
      ))}
      <button type="button" className={styles.tab} onClick={onMenu} aria-expanded={menuOpen}>
        <Tab id="menu" label={tabBarCopy.menu} />
      </button>
    </nav>
  );
}
