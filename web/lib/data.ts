export type View = "home" | "routine" | "care" | "settings";

export type RoomName =
  | "Living room"
  | "Bedroom"
  | "Kitchen"
  | "Bathroom"
  | "Dining room"
  | "Hallway";

export const PROFILE = {
  elderName: "Eleanor Davis",
  firstName: "Eleanor",
  relation: "Mum",
  residence: "The Willow House",
  caregiver: "Jamie Davis",
  caregiverFirstName: "Jamie",
  initials: "JD",
} as const;

export const ROOMS: RoomName[] = [
  "Living room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Dining room",
  "Hallway",
];

export const MARKER_POSITIONS: Record<RoomName, [number, number]> = {
  "Living room": [196, 274],
  Bedroom: [204, 98],
  Kitchen: [432, 105],
  Bathroom: [286, 100],
  "Dining room": [442, 288],
  Hallway: [445, 191],
};

export const ROOM_DETAILS: Record<RoomName, { environment: string; note: string }> = {
  "Living room": { environment: "22°C · Sunlit", note: "Quiet & sunlit" },
  Bedroom: { environment: "21°C · Restful", note: "Calm & restful" },
  Kitchen: { environment: "23°C · Active", note: "Warm & active" },
  Bathroom: { environment: "22°C · Private", note: "Room-level awareness" },
  "Dining room": { environment: "22°C · Bright", note: "Bright & welcoming" },
  Hallway: { environment: "21°C · Passage", note: "Central passage" },
};

export type RoutineStatus = "done" | "current" | "upcoming";

export interface RoutineItem {
  id: string;
  time: string;
  name: string;
  desc: string;
  status: RoutineStatus;
}

export const INITIAL_ROUTINE: RoutineItem[] = [
  { id: "wake", time: "07:00", name: "A gentle start", desc: "Wake up & morning refresh", status: "done" },
  { id: "breakfast", time: "08:00", name: "Breakfast & medication", desc: "A nourishing start to the day", status: "done" },
  { id: "reading", time: "10:30", name: "A moment to unwind", desc: "Reading in the living room", status: "current" },
  { id: "lunch", time: "12:30", name: "Lunch time", desc: "A balanced, home-cooked meal", status: "upcoming" },
  { id: "stroll", time: "15:00", name: "Afternoon tea", desc: "Tea & favourite music in the living room", status: "upcoming" },
  { id: "dinner", time: "18:30", name: "Dinner & evening medication", desc: "Settle into a peaceful evening", status: "upcoming" },
  { id: "rest", time: "21:00", name: "Time to rest", desc: "Bedtime & a good night's sleep", status: "upcoming" },
];

export interface CareUnit {
  id: number;
  room: RoomName;
  code: string;
  battery: number;
  signal: string;
}

export const CARE_UNITS: CareUnit[] = [
  { id: 1, room: "Living room", code: "Unit 01", battery: 98, signal: "Excellent" },
  { id: 2, room: "Bedroom", code: "Unit 02", battery: 96, signal: "Excellent" },
  { id: 3, room: "Kitchen", code: "Unit 03", battery: 99, signal: "Excellent" },
  { id: 4, room: "Bathroom", code: "Unit 04", battery: 94, signal: "Excellent" },
  { id: 5, room: "Dining room", code: "Unit 05", battery: 97, signal: "Excellent" },
  { id: 6, room: "Hallway", code: "Unit 06", battery: 95, signal: "Excellent" },
];

export const TIME_ZONES: Record<string, string> = {
  "Asia/Colombo": "Colombo",
  "Europe/London": "London",
  "America/New_York": "New York",
  "Australia/Sydney": "Sydney",
  "Asia/Dubai": "Dubai",
  "Asia/Singapore": "Singapore",
  "America/Los_Angeles": "Los Angeles",
};

export const VIEW_TITLES: Record<View, string> = {
  home: "Overview",
  routine: "Daily routine",
  care: "Care units",
  settings: "Time & settings",
};
