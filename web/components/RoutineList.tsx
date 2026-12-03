"use client";
import { Icon } from "./icons";
import type { RoutineItem } from "@/lib/data";
export function formatTime(time24: string) {
  const [h, m] = time24.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
export function activityIcon(id: string) {
  return ({ wake: "sun", breakfast: "coffee", reading: "book", lunch: "coffee", stroll: "coffee", dinner: "moon", rest: "moon" } as Record<string, string>)[id] ?? "calendar";
}
export function RoutineList({ items, onToggle, compact = false }: { items: RoutineItem[]; onToggle: (id: string) => void; compact?: boolean }) {
  const visible = compact ? items.filter(i => i.status !== "done").slice(0, 3) : items;
  return <ol className={`routine-list ${compact ? "compact" : ""}`}>
    {visible.map(item => <li key={item.id} className={`routine-item ${item.status}`}>
      <time>{formatTime(item.time)}</time>
      <button type="button" onClick={() => onToggle(item.id)} aria-label={`${item.name}, ${item.status}. ${item.status === "current" ? "Mark complete" : item.status === "done" ? "Mark upcoming" : "Start activity"}`}>
        <span className="activity-icon"><Icon name={activityIcon(item.id)} /></span>
        <span className="activity-text"><strong>{item.name}</strong><span>{item.desc}</span></span>
        <span className="activity-status">{item.status === "done" ? <Icon name="check" /> : item.status === "current" ? <><i />In progress</> : <Icon name="chevron" />}</span>
      </button>
    </li>)}
    {visible.length === 0 && <li className="empty-state"><Icon name="check" /><p>All caught up. A lovely day, well spent.</p></li>}
  </ol>;
}
