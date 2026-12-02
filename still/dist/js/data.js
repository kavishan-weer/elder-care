/**
 * Still — Static domain data for the interactive investor demonstration.
 * All presence, unit, and routine entries are simulated.
 */

export const PROFILE = Object.freeze({
  elderName: 'Eleanor Davis',
  elderShortName: 'Eleanor',
  elderRelation: 'Mum',
  residence: 'The Willow House',
  caregiverName: 'Jamie Davis',
  caregiverFirstName: 'Jamie',
  caregiverInitials: 'JD',
  caregiverRole: 'Family member',
});

export const ROOMS = Object.freeze([
  'Living room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Dining room',
  'Hallway',
]);

export const MARKER_POSITIONS = Object.freeze({
  'Living room': [196, 226],
  Bedroom: [204, 98],
  Kitchen: [432, 114],
  Bathroom: [286, 120],
  'Dining room': [442, 240],
  Hallway: [272, 168],
});

export const ROOM_DETAILS = Object.freeze({
  'Living room': {
    ambientNote: 'Quiet & sunlit · 22°C',
    environment: '22°C · Sunlit',
    settledDefault: 'Settled in · for the last 24 min',
    unitCode: 'Unit 01',
    battery: '98%',
  },
  Bedroom: {
    ambientNote: 'Calm & restful · 21°C',
    environment: '21°C · Restful',
    settledDefault: 'Resting peacefully · just now',
    unitCode: 'Unit 02',
    battery: '96%',
  },
  Kitchen: {
    ambientNote: 'Warm & active · 23°C',
    environment: '23°C · Active',
    settledDefault: 'Moving gently · just now',
    unitCode: 'Unit 03',
    battery: '99%',
  },
  Bathroom: {
    ambientNote: 'Private room-level awareness',
    environment: '22°C · Private',
    settledDefault: 'Present in room · just now',
    unitCode: 'Unit 04',
    battery: '94%',
  },
  'Dining room': {
    ambientNote: 'Bright & welcoming · 22°C',
    environment: '22°C · Bright',
    settledDefault: 'Seated comfortably · just now',
    unitCode: 'Unit 05',
    battery: '97%',
  },
  Hallway: {
    ambientNote: 'Central passage · softly lit',
    environment: '21°C · Passage',
    settledDefault: 'Passing through · just now',
    unitCode: 'Unit 06',
    battery: '95%',
  },
});

export const CARE_UNITS = Object.freeze([
  { id: 1, room: 'Living room', code: 'Unit 01', battery: 98, signal: 'Excellent', firmware: 'v2.4' },
  { id: 2, room: 'Bedroom', code: 'Unit 02', battery: 96, signal: 'Excellent', firmware: 'v2.4' },
  { id: 3, room: 'Kitchen', code: 'Unit 03', battery: 99, signal: 'Excellent', firmware: 'v2.4' },
  { id: 4, room: 'Bathroom', code: 'Unit 04', battery: 94, signal: 'Excellent', firmware: 'v2.4' },
  { id: 5, room: 'Dining room', code: 'Unit 05', battery: 97, signal: 'Excellent', firmware: 'v2.4' },
  { id: 6, room: 'Hallway', code: 'Unit 06', battery: 95, signal: 'Excellent', firmware: 'v2.4' },
]);

export const TIME_ZONES = Object.freeze({
  'Asia/Colombo': 'Colombo',
  'Europe/London': 'London',
  'America/New_York': 'New York',
  'Australia/Sydney': 'Sydney',
  'Asia/Dubai': 'Dubai',
  'Asia/Singapore': 'Singapore',
  'America/Los_Angeles': 'Los Angeles',
});

export const INITIAL_ROUTINE = Object.freeze([
  {
    id: 'wake',
    time: '07:00',
    name: 'A gentle start',
    desc: 'Wake up & morning refresh',
    status: 'done',
  },
  {
    id: 'breakfast',
    time: '08:00',
    name: 'Breakfast & medication',
    desc: 'A nourishing start to the day',
    status: 'done',
  },
  {
    id: 'reading',
    time: '10:30',
    name: 'A moment to unwind',
    desc: 'Reading in the living room',
    status: 'current',
  },
  {
    id: 'lunch',
    time: '12:30',
    name: 'Lunch time',
    desc: 'A balanced, home-cooked meal',
    status: 'upcoming',
  },
  {
    id: 'stroll',
    time: '15:00',
    name: 'An afternoon stroll',
    desc: 'A little movement & fresh air',
    status: 'upcoming',
  },
  {
    id: 'dinner',
    time: '18:30',
    name: 'Dinner & evening medication',
    desc: 'Settle into a peaceful evening',
    status: 'upcoming',
  },
  {
    id: 'rest',
    time: '21:00',
    name: 'Time to rest',
    desc: 'Bedtime & a good night’s sleep',
    status: 'upcoming',
  },
]);

export const VIEW_TITLES = Object.freeze({
  home: 'Overview',
  routine: 'Daily routine',
  units: 'Care units',
  settings: 'Time & settings',
});
