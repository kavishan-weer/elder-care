"use client";
import { Icon } from "./icons";
import type { View } from "@/lib/data";
export const TABS: { view: View; label: string; icon: string }[] = [
  { view: "home", label: "Overview", icon: "home" },
  { view: "routine", label: "Daily routine", icon: "calendar" },
  { view: "care", label: "Care units", icon: "layers" },
  { view: "settings", label: "Settings", icon: "settings" },
];
export function BottomNav({ active, onChange }: { active: View; onChange: (view: View) => void }) {
  return <nav className="mobile-nav" aria-label="Mobile navigation">
    {TABS.map(tab => <button type="button" key={tab.view} onClick={() => onChange(tab.view)} aria-current={active === tab.view ? "page" : undefined} className={active === tab.view ? "active" : ""}>
      <Icon name={tab.icon} /><span>{tab.label}</span>
    </button>)}
  </nav>;
}
