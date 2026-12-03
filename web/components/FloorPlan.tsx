"use client";

import { MARKER_POSITIONS, type RoomName } from "@/lib/data";

interface FloorPlanProps {
  activeRoom: RoomName;
  onSelect: (room: RoomName) => void;
}

function Room({
  name,
  active,
  onSelect,
  children,
}: {
  name: RoomName;
  active: boolean;
  onSelect: (room: RoomName) => void;
  children: React.ReactNode;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Show presence in ${name.toLowerCase()}`}
      aria-pressed={active}
      className="floorplan-room cursor-pointer"
      onClick={() => onSelect(name)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(name);
        }
      }}
    >
      {children}
    </g>
  );
}

export function FloorPlan({ activeRoom, onSelect }: FloorPlanProps) {
  const [x, y] = MARKER_POSITIONS[activeRoom] ?? MARKER_POSITIONS["Living room"];

  return (
    <svg
      viewBox="20 0 500 390"
      className="h-auto w-full max-h-[380px]"
      role="group"
      aria-label="Interactive room-level home map. Select a room to see Eleanor's simulated presence."
    >
      <defs>
        <pattern id="wood" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 0h20M0 20h20M10 0v20" fill="none" stroke="#c7b89a" strokeOpacity="0.16" strokeWidth="0.6" />
        </pattern>
        <pattern id="tile" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#f0eada" />
          <path d="M0 0h14v14" fill="none" stroke="#dbd3c1" strokeWidth="0.6" />
        </pattern>
        <filter id="plan-shadow" x="-6%" y="-6%" width="112%" height="118%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#455437" floodOpacity="0.10" />
        </filter>
        <linearGradient id="marker-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#28a38e" />
          <stop offset="100%" stopColor="#12665e" />
        </linearGradient>
        <linearGradient id="sun-top" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff6dd" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff6dd" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sun-bottom" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#fff6dd" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff6dd" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g filter="url(#plan-shadow)">
        <rect x="36" y="16" width="468" height="336" rx="9" fill="#f1f4e9" stroke="#d4ddcc" strokeWidth="7" />
      </g>

      {/* Bedroom */}
      <Room name="Bedroom" active={activeRoom === "Bedroom"} onSelect={onSelect}>
        <path d="M40 20h190v144H40Z" fill="#f5f7ef" className={activeRoom === "Bedroom" ? "fill-[#e4e9d6]" : "group-hover:fill-[#ede7d8]"} />
        <path d="M40 20h190v144H40Z" fill="url(#wood)" pointerEvents="none" />
        <polygon points="84,20 162,20 174,64 72,64" fill="url(#sun-top)" pointerEvents="none" />
        <rect x="76" y="44" width="104" height="88" rx="5" fill="#d6cdb4" />
        <rect x="79" y="47" width="98" height="82" rx="4" fill="#f0e9d6" />
        <rect x="82" y="47" width="92" height="31" rx="3" fill="#e7dfc9" />
        <rect x="87" y="52" width="37" height="20" rx="4" fill="#faf6ec" />
        <rect x="131" y="52" width="37" height="20" rx="4" fill="#faf6ec" />
        <path d="M80 84h96v44H80Z" fill="#c9c8ae" />
        <path d="M82 90h92" stroke="#e0ddc8" strokeWidth="2" />
        <rect x="56" y="46" width="15" height="22" rx="2.5" fill="#c4b28e" />
        <rect x="185" y="46" width="15" height="22" rx="2.5" fill="#c4b28e" />
        <circle cx="63.5" cy="56" r="4" fill="#f0e6c9" />
        <circle cx="192.5" cy="56" r="4" fill="#f0e6c9" />
        <circle cx="52" cy="32" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="128" y="152" textAnchor="middle" className={activeRoom === "Bedroom" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          BEDROOM
        </text>
      </Room>

      {/* Bathroom */}
      <Room name="Bathroom" active={activeRoom === "Bathroom"} onSelect={onSelect}>
        <path d="M236 20h98v144h-98Z" fill="#efebe0" className={activeRoom === "Bathroom" ? "fill-[#e4e9d6]" : ""} />
        <path d="M236 20h98v144h-98Z" fill="url(#tile)" pointerEvents="none" />
        <rect x="250" y="32" width="68" height="31" rx="12" fill="#e0d9c9" />
        <rect x="254" y="36" width="60" height="23" rx="10" fill="#fcfaf4" />
        <circle cx="306" cy="47.5" r="2.2" fill="#c4bdae" />
        <rect x="254" y="84" width="20" height="28" rx="9" fill="#fdfbf4" stroke="#e0d9c9" />
        <rect x="299" y="82" width="22" height="31" rx="3" fill="#e0d9c9" />
        <ellipse cx="310" cy="94" rx="7" ry="8" fill="#fcfaf4" />
        <circle cx="324" cy="30" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="285" y="151" textAnchor="middle" className={activeRoom === "Bathroom" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          BATHROOM
        </text>
      </Room>

      {/* Kitchen */}
      <Room name="Kitchen" active={activeRoom === "Kitchen"} onSelect={onSelect}>
        <path d="M340 20h160v144H340Z" fill="#f5f7ef" className={activeRoom === "Kitchen" ? "fill-[#e4e9d6]" : ""} />
        <rect x="340" y="20" width="160" height="144" fill="url(#wood)" pointerEvents="none" />
        <polygon points="392,20 458,20 468,62 382,62" fill="url(#sun-top)" pointerEvents="none" />
        <path d="M353 31h133v109h-27V59H353Z" fill="#ded8c5" stroke="#cdc5ae" />
        <path d="M353 31h133v25H353Z" fill="#ede8d8" />
        <rect x="367" y="36" width="36" height="15" rx="3" fill="#c2c0ae" />
        <rect x="371" y="38" width="27" height="11" rx="2" fill="#e6e6d7" />
        <path d="M384 36v-6" stroke="#b3b19a" strokeWidth="2" />
        <rect x="464" y="72" width="18" height="28" rx="2" fill="#8b9180" />
        <g fill="none" stroke="#d4d0bd" strokeWidth="1">
          <circle cx="469" cy="79" r="3" />
          <circle cx="477" cy="79" r="3" />
          <circle cx="469" cy="91" r="3" />
          <circle cx="477" cy="91" r="3" />
        </g>
        <rect x="358" y="78" width="64" height="32" rx="4" fill="#c9b98c" />
        <path d="M361 81h58v26h-58Z" fill="#e0d4b4" />
        <circle cx="488" cy="152" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="412" y="151" textAnchor="middle" className={activeRoom === "Kitchen" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          KITCHEN
        </text>
      </Room>

      {/* Living room */}
      <Room name="Living room" active={activeRoom === "Living room"} onSelect={onSelect}>
        <g transform="translate(0 48)">
        <path d="M40 170h230v130H40Z" fill="#f0f4e8" className={activeRoom === "Living room" ? "fill-[#e4e9d6]" : ""} />
        <path d="M40 170h230v130H40Z" fill="url(#wood)" pointerEvents="none" />
        <polygon points="99,300 185,300 198,252 86,252" fill="url(#sun-bottom)" pointerEvents="none" />
        <rect x="78" y="185" width="144" height="90" rx="24" fill="#dfd6c0" opacity="0.7" />
        <rect x="52" y="184" width="46" height="88" rx="8" fill="#a8ac90" />
        <rect x="53" y="185" width="12" height="86" rx="5" fill="#959a7c" />
        <rect x="67" y="187" width="28" height="37" rx="5" fill="#bfc0a6" />
        <rect x="67" y="229" width="28" height="37" rx="5" fill="#bfc0a6" />
        <rect x="69" y="194" width="21" height="20" rx="4" fill="#e7e6d0" transform="rotate(7 79 204)" />
        <rect x="118" y="210" width="56" height="36" rx="16" fill="#c5b490" />
        <rect x="121" y="210" width="50" height="32" rx="14" fill="#ece2ca" />
        <rect x="133" y="218" width="14" height="16" rx="1.5" fill="#a8ad90" transform="rotate(-12 140 226)" />
        <circle cx="157" cy="225" r="4" fill="#faf6ea" />
        <rect x="228" y="196" width="18" height="64" rx="2.5" fill="#d6cbb0" />
        <rect x="232" y="203" width="5" height="48" rx="1" fill="#8c9477" />
        <circle cx="258" cy="288" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="152" y="288" textAnchor="middle" className={activeRoom === "Living room" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          LIVING ROOM
        </text>
        <g transform="translate(56 286)">
          <circle r="11" fill="#d2cfb2" />
          <path d="M0 8V-7m0 6c-7 0-8-6-3.5-6 3.5 0 3.5 6 3.5 6m0 5c7 0 9-7 4.5-8-3.5 0-4.5 7-4.5 8" stroke="#8c9477" fill="none" strokeWidth="1.8" />
        </g>
        </g>
      </Room>

      {/* Dining room */}
      <Room name="Dining room" active={activeRoom === "Dining room"} onSelect={onSelect}>
        <g transform="translate(0 48)">
        <path d="M276 170h224v130H276Z" fill="#f4f6ec" className={activeRoom === "Dining room" ? "fill-[#e4e9d6]" : ""} />
        <path d="M276 170h224v130H276Z" fill="url(#wood)" pointerEvents="none" />
        <polygon points="365,300 431,300 442,254 354,254" fill="url(#sun-bottom)" pointerEvents="none" />
        <rect x="351" y="193" width="22" height="20" rx="5" fill="#d6cfbc" />
        <rect x="392" y="193" width="22" height="20" rx="5" fill="#d6cfbc" />
        <rect x="351" y="257" width="22" height="20" rx="5" fill="#d6cfbc" />
        <rect x="392" y="257" width="22" height="20" rx="5" fill="#d6cfbc" />
        <rect x="336" y="210" width="96" height="49" rx="16" fill="#cfc09c" />
        <rect x="339" y="211" width="90" height="44" rx="14" fill="#e8dcbe" />
        <ellipse cx="384" cy="234" rx="11" ry="7" fill="#f4efe0" />
        <path d="M381 233c-8-13 4-17 4-5 6-12 14-3 1 6" fill="#a8ad90" />
        <circle cx="488" cy="288" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="386" y="289" textAnchor="middle" className={activeRoom === "Dining room" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          DINING ROOM
        </text>
        <circle cx="477" cy="190" r="10" fill="#d2cfb2" />
        <path d="M477 197v-14m0 8c-10-2-8-9-3.5-6.5m3.5 4c7-9 11-1 3 2" stroke="#8c9477" strokeWidth="1.8" fill="none" />
        </g>
      </Room>

      {/* Hallway */}
      <Room name="Hallway" active={activeRoom === "Hallway"} onSelect={onSelect}>
        <rect x="40" y="168" width="460" height="46" fill={activeRoom === "Hallway" ? "#e4e9d6" : "#f3f0e7"} />
        <path d="M42 182h456m-456 14h456" stroke="#dcd7c9" strokeOpacity="0.3" pointerEvents="none" />
        <circle cx="54" cy="191" r="2.3" fill="#9a9184" opacity="0.7" pointerEvents="none" />
        <text x="270" y="195" textAnchor="middle" className={activeRoom === "Hallway" ? "fill-[#455437] font-bold" : "fill-[#7b8b73]"} fontSize="13" fontWeight="500" letterSpacing="0.03em" pointerEvents="none">
          HALLWAY
        </text>
      </Room>

      {/* Walls */}
      <g stroke="#d4ddcc" strokeWidth="5.5" fill="none" strokeLinecap="round" pointerEvents="none">
        <path d="M233 19v145M337 19v145M40 166h138m33 0h58m29 0h84m35 0h83M40 216h138m33 0h171m35 0h83M273 218v32m0 34v64" />
      </g>

      {/* Door swings */}
      <g fill="none" stroke="#cdc5ae" strokeWidth="1" pointerEvents="none">
        <path d="M178 166h31m60 0h27m86 0h31M178 216v31a31 31 0 0 0 31-31m173 0v31a31 31 0 0 0 31-31M273 284h-32a32 32 0 0 1 32-32" />
      </g>

      {/* Windows */}
      <g stroke="#b9bc9f" strokeWidth="3.2" pointerEvents="none">
        <path d="M84 16h78m230 0h66M99 352h86m180 0h66" />
      </g>
      <g stroke="#f7f3e8" strokeWidth="1.1" pointerEvents="none">
        <path d="M84 16h78m230 0h66M99 352h86m180 0h66" />
      </g>

      {/* Caption */}
      <text x="270" y="378" textAnchor="middle" fill="#9a9184" fontSize="12" letterSpacing="0.04em" pointerEvents="none">
        The Willow House · Ground floor
      </text>

      {/* Presence marker */}
      <g transform={`translate(${x} ${y})`} pointerEvents="none" className="transition-transform duration-500 ease-out">
        <circle r={activeRoom === "Hallway" ? 22 : 26} fill="#209581" fillOpacity="0.15" />
        <circle r="15.5" fill="url(#marker-grad)" stroke="#ffffff" strokeWidth="3" />
        <text fill="#ffffff" fontSize="12" fontWeight="600" textAnchor="middle" dy="3.5">
          E
        </text>
        <circle cx="11.5" cy="-10.5" r="4.2" fill="#209581" stroke="#ffffff" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
