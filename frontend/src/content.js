// All the words on the website live here, so they can be changed without touching the layout.

export const CONTACT = {
  email: 'redsparrowcloudcomputing@gmail.com',
  phone: '+91 95249 25730',
  phoneHref: 'tel:+919524925730',
  town: 'Vaniyambadi',
};

export const TAGLINE = 'One step ahead';

export const NAV = [
  { href: '#work', label: 'What we do' },
  { href: '#services', label: 'Services' },
  { href: '#questions', label: 'Questions' },
];

export const HERO = {
  title: 'A web app built just for you, on any device',
  text: 'For any school, business or organisation, we build a web app around the way you work. It opens on a phone, tablet or computer, and we look after it.',
};

export const WORK = {
  title: 'We make it, and we take care of it',
  cards: [
    { icon: 'code', title: 'We build it', text: 'We listen to what you need first, then we start building your web app.' },
    { icon: 'cloud', title: 'We put it online', text: 'On your own web address, open only to your people.' },
    { icon: 'refresh', title: 'We look after it', text: 'We keep watch over it and help you any time, day or night.' },
  ],
};

// Each card: the headache, then what the web app does about it.
export const SCHOOL = {
  title: 'Run your entire school from one simple web app',
  lead: 'Less paperwork, fewer phone calls, and more time for teaching.',
  text: 'Timetables, exams, fees and report cards in one place, set up the way your school works.',
  cards: [
    { icon: 'calendar', problem: 'Timetable takes days?', answer: 'The web app makes it, with no teacher in two classes at once.' },
    { icon: 'personAbsent', problem: 'Teacher absent today?', answer: 'See who is free and send cover.' },
    { icon: 'bars', problem: 'Which teachers are doing well?', answer: 'One clear performance score for each teacher.' },
    { icon: 'medal', problem: 'Student of the year disputes?', answer: 'A fair pick, by marks and attendance.' },
    { icon: 'megaphone', problem: 'Parents calling for results?', answer: 'Out to everyone at once, on the date you set.' },
    { icon: 'document', problem: 'Report cards to print and sign?', answer: 'Ready to print, and parents sign in the web app.' },
    { icon: 'certificate', problem: 'TC request waiting?', answer: 'Fees checked, approved and printed in one place.' },
    { icon: 'card', problem: 'Fees still unpaid?', answer: 'Remind parents, who pay by UPI or cash.' },
  ],
  also: 'admissions, attendance, exam halls, activities, sports results and moving to the new school year.',
  sample: {
    title: 'What the principal sees',
    note: 'Attendance by class, live as teachers mark it.',
    // height: bar height in pixels. low: shown in red.
    bars: [
      { label: '6', height: 96 },
      { label: '7', height: 72, low: true },
      { label: '8', height: 104 },
      { label: '9', height: 88 },
      { label: '10', height: 100 },
    ],
  },
};

export const TANNERY = {
  title: 'Run your whole tannery from one simple web app',
  lead: 'See what is being done, who is doing it and what is still waiting.',
  text: 'Follow every order from raw leather to finished leather, set up the way your tannery works.',
  cards: [
    { icon: 'document', problem: 'Client’s instructions lost?', answer: 'Create the order and keep everything they asked for with it.' },
    { icon: 'phone', problem: 'Calling the floor for updates?', answer: 'See which process every order is in.' },
    { icon: 'personDone', problem: 'Who has this job?', answer: 'See who gave it, who took it and who finished it.' },
    { icon: 'personNext', problem: 'Work waiting for someone?', answer: 'See it and give it to the right person.' },
    { icon: 'bars', problem: 'Who is working well?', answer: 'See how workers and managers are performing.' },
    { icon: 'grid', problem: 'A manager for every division?', answer: 'Each one handles their own, such as finishing.' },
    { icon: 'clock', problem: 'Order running late?', answer: 'It stands out, so you can act on it.' },
    { icon: 'back', problem: 'A few skins need rework?', answer: 'Only those go back. The rest keep moving.' },
  ],
  also: 'one priority list for every team, and a count of rejected skins.',
  sample: {
    title: 'What the owner sees',
    note: 'Moves forward as each team marks its work done.',
    // The names and orders are made up. If you change the number of processes,
    // change the "tannery sample" animations in styles.css to match.
    processes: [
      { name: 'Raw hide', who: 'Imran' },
      { name: 'Pickling', who: 'Imran' },
      { name: 'Wet blue', who: 'Kumar' },
      { name: 'Crusting', who: 'Ravi' },
      { name: 'Dyeing', who: 'Selvam' },
      { name: 'Finishing', who: 'Arif' },
      { name: 'Sorting', who: 'Salma' },
      { name: 'Dispatch', who: 'Salma' },
    ],
    // at: the process the order starts in, counted from 0.
    orders: [
      { name: 'Order 104', leather: 'Goat', at: 1 },
      { name: 'Order 101', leather: 'Sheep', at: 4 },
      { name: 'Order 98', leather: 'Cow', at: 5, late: true },
    ],
  },
};

export const OTHER = {
  title: 'Another business?',
  text: 'Tell us how you work. We will build your web app around it.',
};

export const SECURITY = 'Your data is protected, and each person sees only what they are allowed to see.';

export const FAQ = {
  title: 'Questions people ask us',
  items: [
    { q: 'Do I need a computer to use it?', a: 'No. The web app opens on a phone, a tablet or a computer. You only need the internet.' },
    { q: 'Is it the same for every customer?', a: 'No. We customise it to fit the way you already work.' },
    { q: 'Who can see our information?', a: 'Only your people. Each person signs in and sees only what they are allowed to see. It runs on your own web address.' },
    { q: 'Who looks after it once we start?', a: 'We do. We keep it online, update it and fix problems.' },
    { q: 'When can I get help?', a: 'Any time, day or night. We keep watch over your web app and support you for as long as you use it.' },
    { q: 'Can I see it before I decide?', a: 'Yes. Book a free demo and we will show you how it works.' },
  ],
};

export const BOOKING = {
  title: 'Stay one step ahead with your own web app',
  text: 'Book a free demo and see it working.',
  hint: 'Give an email, a phone number, or both. We will reply to fix a time.',
};

// Must match ALLOWED_INTERESTS in backend/src/validate.js
export const INTERESTS = ['School web app', 'Tannery web app', 'Something else'];
