"use client";

import { useEffect, useMemo, useState } from "react";
import { CARE_UNITS, INITIAL_ROUTINE, PROFILE, ROOMS, ROOM_DETAILS, TIME_ZONES, VIEW_TITLES, type RoomName, type RoutineItem, type View } from "@/lib/data";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/Portrait";
import { FloorPlan } from "@/components/FloorPlan";
import { RoutineList, formatTime, activityIcon } from "@/components/RoutineList";
import { BottomNav, TABS } from "@/components/BottomNav";
import { Sheet } from "@/components/Sheet";

type Dialog = "updates" | "about" | "edit" | "help" | null;
function clock(zone: string, now: Date | null) {
  return now ? new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: zone }).format(now) : "—:——";
}
function ProgressRing({ percent, small = false }: { percent: number; small?: boolean }) {
  return <div className={`progress-ring ${small ? "small" : ""}`}>
    <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" className="ring-track" /><circle cx="60" cy="60" r="50" className="ring-fill" strokeDasharray="314.16" strokeDashoffset={314.16 * (1 - percent / 100)} /></svg>
    <div><strong>{percent}<span>%</span></strong><span>completed</span></div>
  </div>;
}

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [room, setRoom] = useState<RoomName>("Living room");
  const [routine, setRoutine] = useState<RoutineItem[]>(INITIAL_ROUTINE.map(i => ({ ...i })));
  const [elderZone, setElderZone] = useState("Asia/Colombo");
  const [viewerZone, setViewerZone] = useState("Europe/London");
  const [now, setNow] = useState<Date | null>(null);
  const [ready, setReady] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [dialog, setDialog] = useState<Dialog>(null);
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState<RoutineItem[]>([]);
  const [toast, setToast] = useState("");
  useEffect(() => {
    setNow(new Date());
    try {
      const saved = JSON.parse(localStorage.getItem("still-care-v2") || "null");
      if (saved) {
        if (TIME_ZONES[saved.elderZone]) setElderZone(saved.elderZone);
        if (TIME_ZONES[saved.viewerZone]) setViewerZone(saved.viewerZone);
        if (Array.isArray(saved.routine) && saved.routine.length === INITIAL_ROUTINE.length && saved.routine.every((i: RoutineItem) => INITIAL_ROUTINE.some(original => original.id === i.id) && typeof i.name === "string" && typeof i.desc === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(i.time) && ["done", "current", "upcoming"].includes(i.status))) {
          setRoutine(saved.routine.map((item: RoutineItem) => {
            // Refresh the previous sample activity while keeping saved times and progress.
            if (item.id !== "stroll") return item;
            const indoorActivity = INITIAL_ROUTINE.find(activity => activity.id === item.id)!;
            return {
              ...item,
              name: item.name === "An afternoon stroll" ? indoorActivity.name : item.name,
              desc: item.desc === "A little movement & fresh air" ? indoorActivity.desc : item.desc,
            };
          }));
        }
      }
    } catch { /* A new session can always use the sample day. */ }
    setReady(true);
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("still-care-v2", JSON.stringify({ elderZone, viewerZone, routine })); }, [elderZone, viewerZone, routine, ready]);
  useEffect(() => {
    if (!tourPlaying) return;
    const id = window.setInterval(() => setRoom(prev => ROOMS[(ROOMS.indexOf(prev) + 1) % ROOMS.length]), 2800);
    return () => clearInterval(id);
  }, [tourPlaying]);
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(""), 3500); return () => clearTimeout(id); }, [toast]);
  const stats = useMemo(() => { const completed = routine.filter(i => i.status === "done").length; return { completed, total: routine.length, percent: Math.round(completed / routine.length * 100) }; }, [routine]);
  const current = routine.find(i => i.status === "current") ?? routine.find(i => i.status === "upcoming") ?? routine[routine.length - 1];
  const unit = CARE_UNITS.find(u => u.id === selectedUnit);
  function navigate(next: View) { setView(next); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function selectRoom(next: RoomName) { setTourPlaying(false); setRoom(next); }
  function cycleRoutine(id: string) {
    setRoutine(prev => prev.map(i => i.id === id ? { ...i, status: i.status === "done" ? "upcoming" : i.status === "current" ? "done" : "current" } : i.status === "current" && prev.find(t => t.id === id)?.status === "upcoming" ? { ...i, status: "done" } : i));
  }
  function editRoutine() { setDraft(routine.map(i => ({ ...i }))); setDialog("edit"); }
  const date = now ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: elderZone }).format(now) : "Today";
  const heading = view === "home" ? "A little closer, Jamie." : view === "routine" ? "A day in her rhythm." : view === "care" ? "Quiet care. Connected." : "Make yourself at home.";
  const subtitle = view === "home" ? "A little peace of mind. Wherever you are." : view === "routine" ? "Familiar moments that make a day feel like hers." : view === "care" ? "A little reassurance, in every room." : "The little details that keep you in sync.";

  const timeline = (compact = false) => <section className={`card schedule-card ${compact ? "" : "full-schedule"}`}>
    <div className="card-heading"><div><span className="eyebrow">HER DAILY RHYTHM</span><h2>{compact ? "The rest of her day" : "Today's schedule"}</h2></div>{compact ? <button className="text-button" onClick={() => navigate("routine")}>View routine <Icon name="arrow" /></button> : <button className="icon-button subtle" onClick={editRoutine} aria-label="Edit routine"><Icon name="settings" /></button>}</div>
    {!compact && <div className="schedule-tools"><div className="segmented" aria-label="Filter activities">{["all", "done", "upcoming"].map(f => <button key={f} aria-pressed={filter === f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>{f === "all" ? "All activities" : f === "done" ? "Completed" : "Upcoming"}<span>{f === "all" ? routine.length : routine.filter(i => i.status === f).length}</span></button>)}</div><span className="timezone-note"><Icon name="globe" />{TIME_ZONES[elderZone]} time</span></div>}
    <RoutineList items={filter === "all" || compact ? routine : routine.filter(i => i.status === filter)} onToggle={cycleRoutine} compact={compact} />
    <div className="schedule-foot"><Icon name="info" /><span>Sample day · Select an activity to update its status.</span></div>
  </section>;

  const homeMap = <section className="card home-map">
    <div className="card-heading"><div><span className="eyebrow">A LITTLE REASSURANCE</span><h2>At home, at ease.</h2></div><span className="status-pill"><i />Demo presence</span></div>
    <div className="room-summary"><span className="room-symbol"><Icon name="home" /></span><div><strong>In the {room.toLowerCase()}</strong><span>{ROOM_DETAILS[room].note} <span className="dot-separator">·</span> {ROOM_DETAILS[room].environment.split(" · ")[0]}</span></div><button className="icon-button subtle" onClick={() => setDialog("about")} aria-label="About room sensing"><Icon name="info" /></button></div>
    <div className="floorplan-wrap"><FloorPlan activeRoom={room} onSelect={selectRoom} /></div>
    <div className="room-picker" aria-label="Select a room">{ROOMS.map(r => <button key={r} aria-pressed={room === r} className={room === r ? "selected" : ""} onClick={() => selectRoom(r)}>{r}</button>)}</div>
    <div className="map-footer"><span><span className="live-dot" />Room-level awareness</span><button className={`text-button ${tourPlaying ? "playing" : ""}`} aria-pressed={tourPlaying} onClick={() => setTourPlaying(!tourPlaying)}><Icon name={tourPlaying ? "pause" : "play"} />{tourPlaying ? "Pause tour" : "Explore home"}</button></div>
  </section>;

  const clocks = <section className="card clocks-card"><div className="card-heading"><div><span className="eyebrow">NEAR, EVEN FROM AFAR</span><h2>Two places. One connection.</h2></div><Icon name="globe" /></div><div className="clocks-grid">{[{ label: "Eleanor's time", zone: elderZone, icon: "sun" }, { label: "Your time", zone: viewerZone, icon: "globe" }].map(t => <div key={t.label}><div className="clock-label"><Icon name={t.icon} /><span>{t.label}</span></div><strong>{clock(t.zone, now)}</strong><span>{TIME_ZONES[t.zone]}</span></div>)}</div></section>;

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="wordmark" href="#" onClick={e => { e.preventDefault(); navigate("home"); }}>still<span>✳</span></a>
      <p className="brand-caption">A calmer way to care.</p>
      <div className="workspace-label">YOUR CARE SPACE</div>
      <nav aria-label="Primary navigation">{TABS.map(tab => <button key={tab.view} className={`nav-item ${view === tab.view ? "active" : ""}`} aria-current={view === tab.view ? "page" : undefined} onClick={() => navigate(tab.view)}><Icon name={tab.icon} /><span>{tab.label}</span>{view === tab.view && <span className="nav-dot" />}</button>)}</nav>
      <div className="sidebar-bottom"><div className="care-promise"><span className="promise-icon"><Icon name="heart" /></span><h3>Care feels closer.</h3><p>A quiet connection.<br />A little more peace of mind.</p><button onClick={() => setDialog("about")}>Discover Still <Icon name="arrow" /></button></div><button className="support-button" onClick={() => setDialog("help")}><Icon name="help" />A little help</button><button className="account" onClick={() => navigate("settings")}><span className="avatar jamie">J</span><span><strong>Jamie Davis</strong><small>Family caregiver</small></span><Icon name="chevron" /></button></div>
    </aside>
    <div className="main-shell">
      <header className="topbar"><div className="breadcrumb"><span className="mobile-wordmark">still<span>✳</span></span><span className="desktop-breadcrumb">Your care space <span>/</span> <strong>{VIEW_TITLES[view]}</strong></span></div><div className="topbar-actions"><span className="demo-label"><i />Interactive demo</span><span className="topbar-divider" /><button className="icon-button notification-button" aria-label="View care updates" onClick={() => setDialog("updates")}><Icon name="bell" /><i /></button><button className="avatar jamie top-avatar" onClick={() => navigate("settings")} aria-label="Open your settings">J</button></div></header>
      <main id="main-content">
        <div className="page-intro"><div><div className="greeting"><Icon name="sun" />HERE FOR THE LITTLE THINGS</div><h1>{heading}</h1><p>{subtitle}</p></div><div className="date-chip"><Icon name="calendar" /><span>{date}<small>Eleanor's local date</small></span></div></div>

        {view === "home" && <div className="view-enter">
          <div className="overview-top">
            <section className="connection-hero"><div className="hero-copy"><span className="hero-kicker"><i />THE WILLOW HOUSE</span><h2>Her familiar place.<br />Your peace of mind.</h2><p>Room to be independent.<br />Reassurance to feel connected.</p><button className="round-link" onClick={() => setDialog("about")}>Thoughtfully connected <span><Icon name="arrow" /></span></button></div><div className="hero-art" aria-hidden="true"><svg viewBox="0 0 280 260"><ellipse cx="155" cy="229" rx="110" ry="16" fill="#b6bea2" opacity=".35"/><path d="M45 119 153 45l97 71v106H45Z" fill="#f7faf2"/><path d="m26 120 126-88 116 85" fill="none" stroke="#697358" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/><path d="M145 46v176h105V118Z" fill="#e0e9d2"/><rect x="78" y="132" width="44" height="48" rx="21" fill="#d1d7bd"/><path d="M100 133v47m-21-22h43" stroke="#f7faf2" strokeWidth="4"/><path d="M175 222v-66a20 20 0 0 1 40 0v66" fill="#929d7a"/><circle cx="206" cy="184" r="3" fill="#d8e8ce"/><rect x="153" y="75" width="33" height="36" rx="16" fill="#d1d7bd"/><path d="M170 76v35" stroke="#f7faf2" strokeWidth="3"/><path d="M47 225v-53m0 18c-30-5-35-30-23-31 19-2 23 31 23 31m0-11c22-8 36-32 20-35-16-2-20 35-20 35" stroke="#7a885e" fill="#a6b48b" strokeWidth="3"/><path d="M32 207h31l-5 23H37Z" fill="#b1be8f"/><path d="M235 222v-45m0 15c-25-9-28-29-16-29 12 0 16 29 16 29m0-13c23-5 30-26 18-27-14-2-18 27-18 27" stroke="#7a885e" fill="#a6b48b" strokeWidth="3"/><path d="M223 210h25l-4 20h-17Z" fill="#f1f3dc"/><path d="m74 70 5-8m142-19 6 6m-27-27 2 9" stroke="#94a080" strokeWidth="2" strokeLinecap="round"/></svg><span className="floating-heart"><Icon name="heart" /></span></div></section>
            <section className="profile-card"><div className="profile-top"><Portrait className="profile-portrait" /><span className="status-pill"><i />At home</span></div><div><span className="eyebrow">YOU'RE HERE FOR</span><h2>Eleanor Davis<span>Mum</span></h2><p><Icon name="home" />The Willow House · Colombo</p></div><div className="profile-footer"><span><Icon name="shield" />Quietly connected</span><button className="icon-button" aria-label="View Eleanor's care information" onClick={() => setDialog("about")}><Icon name="arrow" /></button></div></section>
          </div>
          <div className="overview-body"><div className="main-column">{homeMap}{timeline(true)}</div><div className="side-column">
            <section className="card rhythm-card"><div className="card-heading"><h2>Today's rhythm</h2><span className="mini-icon"><Icon name="sparkle" /></span></div><div className="rhythm-body"><ProgressRing percent={stats.percent} /><div><strong>{stats.completed}<span> / {stats.total}</span></strong><p>Little moments<br />completed today</p></div></div><div className="rhythm-foot"><span><i />{stats.completed === stats.total ? "A day well spent" : "One moment at a time"}</span><button className="icon-button" onClick={() => navigate("routine")} aria-label="View daily rhythm"><Icon name="arrow" /></button></div></section>
            <section className="now-card"><div className="now-top"><span className="eyebrow">{current.status === "current" ? "HAPPENING NOW" : current.status === "done" ? "DAY COMPLETE" : "COMING UP"}</span><span className="now-icon"><Icon name={activityIcon(current.id)} /></span></div><h2>{current.name}</h2><p>{current.desc}</p><div><span><Icon name="clock" />{formatTime(current.time)}</span><button className="icon-button" aria-label={current.status === "done" ? "View routine" : "Complete current activity"} onClick={() => current.status === "done" ? navigate("routine") : cycleRoutine(current.id)}><Icon name={current.status === "done" ? "arrow" : "check"} /></button></div></section>
            <button className="connected-card" onClick={() => navigate("care")}><span className="connected-symbol"><Icon name="layers" /></span><span><strong>A home in harmony</strong><small>All 6 care units connected</small></span><Icon name="chevron" /></button>
            {clocks}
          </div></div>
        </div>}

        {view === "routine" && <div className="view-enter routine-layout"><div className="main-column"><section className="routine-hero"><div><span className="eyebrow">EVERY LITTLE MOMENT COUNTS</span><h2>Familiar days.<br />A reassuring rhythm.</h2><p>{stats.completed} of {stats.total} activities complete. Each at her own pace.</p><button className="primary-button" onClick={editRoutine}><Icon name="settings" />Personalize her routine</button></div><ProgressRing percent={stats.percent} /></section>{timeline()}</div><div className="side-column"><section className="card routine-summary"><span className="eyebrow">{current.status === "current" ? "IN THIS MOMENT" : "HER NEXT MOMENT"}</span><span className="large-activity"><Icon name={activityIcon(current.id)} /></span><h2>{current.name}</h2><p>{current.desc}</p><span className="time-pill"><Icon name="clock" />{formatTime(current.time)}</span><button className="primary-button" onClick={() => cycleRoutine(current.id)}>{current.status === "current" ? "Mark as complete" : current.status === "done" ? "Mark as upcoming" : "Start this activity"}<Icon name="check" /></button></section><section className="gentle-note"><Icon name="leaf" /><h3>A rhythm, not a race.</h3><p>The best routine leaves room for life. Adjust her day to the things that make her feel most at home.</p></section>{clocks}<button className="reset-button" onClick={() => { setRoutine(INITIAL_ROUTINE.map(i => ({ ...i }))); setToast("Sample day has been reset."); }}><Icon name="refresh" />Reset sample day</button></div></div>}

        {view === "care" && <div className="view-enter"><section className="care-banner"><div className="care-banner-icon"><Icon name="shield" /></div><div><span className="eyebrow">THE WILLOW HOUSE</span><h2>A home that looks out for her.</h2><p>Six quiet care units. Connected, room by room.</p></div><div className="care-banner-stat"><strong>6<span>/6</span></strong><span><i />Units online</span></div><div className="care-banner-stat"><strong>97<span>%</span></strong><span>Average battery</span></div></section><div className="section-label"><h2>Her connected home</h2><span className="status-pill"><i />All systems connected</span></div><div className="unit-grid">{CARE_UNITS.map(u => <button className="card unit-card" key={u.id} onClick={() => setSelectedUnit(u.id)}><div className="unit-top"><span className="sensor-visual"><span /><i /></span><span className="status-pill"><i />Online</span></div><h3>{u.room}</h3><p>Still Sense · {u.code}</p><div className="unit-presence">{u.room === room ? <><span className="live-dot" />Eleanor is here</> : <><span />Quietly sensing</>}</div><div className="unit-metrics"><span><Icon name="battery" />{u.battery}%</span><span><Icon name="signal" />{u.signal}</span><Icon name="arrow" /></div></button>)}</div><div className="care-bottom">{homeMap}<section className="privacy-card"><Icon name="lock" /><span className="eyebrow">HER HOME. HER PRIVACY.</span><h2>Peace of mind.<br />Room to be herself.</h2><p>Presence sensing that respects her space. No cameras, no wearables. Just a quiet connection to the places she calls home.</p><button className="text-button" onClick={() => setDialog("about")}>How Still works <Icon name="arrow" /></button></section></div></div>}

        {view === "settings" && <div className="view-enter settings-layout"><div className="main-column"><section className="card settings-card"><div className="card-heading"><div><span className="eyebrow">CLOSER ACROSS THE MILES</span><h2>Your time, together.</h2></div><span className="mini-icon"><Icon name="globe" /></span></div><p>A local clock for each of you. Her routine always follows her time.</p><div className="settings-fields"><label><span>Eleanor's time zone</span><select value={elderZone} onChange={e => { setElderZone(e.target.value); setToast("Eleanor's time zone updated."); }}>{Object.entries(TIME_ZONES).map(([zone, city]) => <option key={zone} value={zone}>{city}</option>)}</select><small>For Eleanor at The Willow House</small></label><label><span>Your time zone</span><select value={viewerZone} onChange={e => { setViewerZone(e.target.value); setToast("Your time zone updated."); }}>{Object.entries(TIME_ZONES).map(([zone, city]) => <option key={zone} value={zone}>{city}</option>)}</select><small>For you, wherever you are</small></label></div><div className="saved-indicator"><Icon name="check" />Preferences save automatically on this device.</div></section><section className="card about-demo"><span className="eyebrow">A THOUGHTFUL PRODUCT CONCEPT</span><h2>A little about this space.</h2><p>Still is an interactive elder-care concept. Eleanor's profile, room presence, routines, and connected units use sample data. The clocks show the real time in your chosen locations.</p><p>This demo is not connected to live sensors or medical services.</p><span className="demo-label"><i />Interactive demo</span></section></div><div className="side-column">{clocks}<section className="gentle-note"><Icon name="heart" /><h3>Made for your kind of care.</h3><p>For the everyday moments and the miles in between. A little closer, always.</p><button className="text-button" onClick={() => setDialog("help")}>A little help <Icon name="arrow" /></button></section></div></div>}

        <footer className="page-footer"><span>still<span className="footer-flower">✳</span> <span className="footer-message">A little closer, always.</span></span><span><Icon name="lock" />Thoughtfully private. Quietly connected.</span></footer>
      </main>
    </div>
    <BottomNav active={view} onChange={navigate} />
    <Sheet open={dialog !== null || unit !== undefined} onClose={() => { setDialog(null); setSelectedUnit(null); }} eyebrow={unit ? "YOUR CONNECTED HOME" : dialog === "edit" ? "MADE AROUND HER" : dialog === "updates" ? "YOUR CARE UPDATES" : dialog === "help" ? "A LITTLE GUIDANCE" : "THOUGHTFULLY CONNECTED"} title={unit ? `${unit.room} care unit` : dialog === "edit" ? "Her day. Her way." : dialog === "updates" ? "A little peace of mind." : dialog === "help" ? "Make yourself at home." : "Connection, with room to be herself."}>
      {unit && <div className="unit-detail"><span className="status-pill"><i />Online · Sample device</span><p>Still Sense · {unit.code} senses room-level presence in the {unit.room.toLowerCase()} without cameras or wearables.</p><div className="detail-stats"><span><Icon name="battery" /><strong>{unit.battery}%</strong>Battery</span><span><Icon name="signal" /><strong>{unit.signal}</strong>Signal</span></div><button className="primary-button" onClick={() => { setRoom(unit.room); setSelectedUnit(null); navigate("home"); }}>View room<Icon name="arrow" /></button></div>}
      {dialog === "about" && <div className="dialog-prose"><div className="dialog-illustration"><Icon name="home" /><Icon name="heart" /></div><p>Still uses quiet indoor care units to sense which room Eleanor is in, giving you a reassuring sense of her day while respecting her independence.</p><div className="privacy-points"><span><Icon name="shield" />Room-level awareness</span><span><Icon name="lock" />No cameras or wearables</span><span><Icon name="heart" />Designed around everyday life</span></div><p className="fine-print">This is a product concept with simulated presence. Select a room or explore the home to try it.</p></div>}
      {dialog === "updates" && <div className="updates-list"><div><span className="update-icon"><Icon name="shield" /></span><div><h3>Her home is connected</h3><p>All six sample care units are online at The Willow House.</p></div></div><div><span className="update-icon aqua"><Icon name="calendar" /></span><div><h3>One moment at a time</h3><p>Eleanor has completed {stats.completed} of {stats.total} activities today.</p></div></div><span className="fine-print">Demo updates · No live monitoring or alerts</span></div>}
      {dialog === "help" && <div className="dialog-prose"><p>Start with her overview for a quiet snapshot of home. Here's what you can explore:</p><div className="help-items">{[{ icon: "home", title: "Explore her home", text: "Select a room on the map to move Eleanor's sample presence." }, { icon: "calendar", title: "Follow her rhythm", text: "Select an activity to start it, complete it, or make it upcoming again. Personalize names and times in Daily routine." }, { icon: "globe", title: "Stay in sync", text: "Choose both time zones in Settings. Your preferences and routine save on this device." }].map(i => <div key={i.title}><Icon name={i.icon} /><div><h3>{i.title}</h3><p>{i.text}</p></div></div>)}</div></div>}
      {dialog === "edit" && <form className="routine-form" onSubmit={e => { e.preventDefault(); setRoutine([...draft].sort((a, b) => a.time.localeCompare(b.time))); setDialog(null); setToast("Her routine has been updated."); }}><p>Make room for her favourite moments. Changes save on this device.</p>{draft.map((item, index) => <div className="edit-activity" key={item.id}><label><span>Activity {index + 1}</span><input required maxLength={60} aria-label={`Activity ${index + 1} name`} value={item.name} onChange={e => setDraft(prev => prev.map(i => i.id === item.id ? { ...i, name: e.target.value } : i))} /></label><label><span>Time</span><input required type="time" value={item.time} onChange={e => setDraft(prev => prev.map(i => i.id === item.id ? { ...i, time: e.target.value } : i))} /></label></div>)}<div className="form-actions"><button type="button" className="secondary-button" onClick={() => setDialog(null)}>Cancel</button><button type="submit" className="primary-button">Save her routine<Icon name="check" /></button></div></form>}
    </Sheet>
    {toast && <div className="toast" role="status"><Icon name="check" />{toast}</div>}
  </div>;
}
