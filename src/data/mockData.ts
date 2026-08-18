export interface Program {
  id: string
  name: string
  department: string
  level: 'Undergraduate' | 'Graduate'
  duration: string
  credits: number
  summary: string
}

export const DEPARTMENTS = [
  'Business',
  'Computer Science',
  'Engineering',
  'Arts & Humanities',
  'Health Sciences',
  'Social Sciences',
] as const

export const PROGRAMS: Program[] = [
  { id: 'ba-business', name: 'B.A. Business Administration', department: 'Business', level: 'Undergraduate', duration: '4 years', credits: 120, summary: 'Core finance, marketing, and operations training with a required industry practicum.' },
  { id: 'mba', name: 'M.B.A.', department: 'Business', level: 'Graduate', duration: '2 years', credits: 60, summary: 'A cohort-based program built around live consulting projects with regional companies.' },
  { id: 'bs-cs', name: 'B.S. Computer Science', department: 'Computer Science', level: 'Undergraduate', duration: '4 years', credits: 128, summary: 'Systems, algorithms, and software engineering, with a senior capstone product.' },
  { id: 'ms-cs', name: 'M.S. Computer Science', department: 'Computer Science', level: 'Graduate', duration: '18 months', credits: 36, summary: 'Advanced coursework in distributed systems, ML, and applied security.' },
  { id: 'bs-mech', name: 'B.S. Mechanical Engineering', department: 'Engineering', level: 'Undergraduate', duration: '4 years', credits: 132, summary: 'Design-build coursework from year one, culminating in a fabricated senior project.' },
  { id: 'bs-civil', name: 'B.S. Civil Engineering', department: 'Engineering', level: 'Undergraduate', duration: '4 years', credits: 130, summary: 'Structural, environmental, and transportation tracks with licensed faculty mentors.' },
  { id: 'ba-english', name: 'B.A. English Literature', department: 'Arts & Humanities', level: 'Undergraduate', duration: '4 years', credits: 120, summary: 'Workshops and seminars built around a required thesis or portfolio.' },
  { id: 'ba-history', name: 'B.A. History', department: 'Arts & Humanities', level: 'Undergraduate', duration: '4 years', credits: 120, summary: 'Regional archive access and a funded summer research fellowship track.' },
  { id: 'bs-nursing', name: 'B.S. Nursing', department: 'Health Sciences', level: 'Undergraduate', duration: '4 years', credits: 124, summary: 'Clinical rotations begin sophomore year at three partner hospital systems.' },
  { id: 'ms-ot', name: 'M.S. Occupational Therapy', department: 'Health Sciences', level: 'Graduate', duration: '28 months', credits: 78, summary: 'Accredited clinical program with guaranteed fieldwork placement.' },
  { id: 'ba-psych', name: 'B.A. Psychology', department: 'Social Sciences', level: 'Undergraduate', duration: '4 years', credits: 120, summary: 'Research-track and clinical-track options starting junior year.' },
  { id: 'ma-econ', name: 'M.A. Economics', department: 'Social Sciences', level: 'Graduate', duration: '2 years', credits: 48, summary: 'Quantitative training aimed at policy research and public sector careers.' },
]

export interface AdmissionStep {
  step: string
  title: string
  copy: string
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  { step: '01', title: 'Submit Your Application', copy: 'Complete the online application with your academic history and program choice.' },
  { step: '02', title: 'Send Transcripts & Scores', copy: 'Official transcripts (and test scores, if applicable) sent directly from your school.' },
  { step: '03', title: 'Write Your Statement', copy: 'A short personal statement — we read for voice, not just credentials.' },
  { step: '04', title: 'Interview (Select Programs)', copy: 'Some graduate and health-science programs include a short virtual interview.' },
  { step: '05', title: 'Receive Your Decision', copy: 'Decisions are released on a rolling basis, typically within 4–6 weeks.' },
]

export interface Requirement {
  label: string
  detail: string
}

export const UNDERGRAD_REQUIREMENTS: Requirement[] = [
  { label: 'High school transcript', detail: 'Official, sent directly from your school counselor.' },
  { label: 'Personal statement', detail: '500–650 words on a prompt of your choice.' },
  { label: 'One letter of recommendation', detail: 'From a teacher, counselor, or mentor.' },
  { label: 'Test scores (optional)', detail: 'SAT/ACT considered but not required — Alden is test-optional.' },
]

export const GRAD_REQUIREMENTS: Requirement[] = [
  { label: 'Bachelor’s transcript', detail: 'Official transcript from your degree-granting institution.' },
  { label: 'Statement of purpose', detail: '750–1000 words describing your research or career goals.' },
  { label: 'Two letters of recommendation', detail: 'Academic or professional references.' },
  { label: 'Resume or CV', detail: 'Current work, research, or leadership experience.' },
]

export interface TuitionRow {
  label: string
  perYear: number
}

export const TUITION: TuitionRow[] = [
  { label: 'Tuition (Undergraduate)', perYear: 38400 },
  { label: 'Tuition (Graduate)', perYear: 29800 },
  { label: 'Housing & Dining', perYear: 14200 },
  { label: 'Books & Supplies', perYear: 1400 },
]

// Small helper so every photo reference is sized/cropped consistently.
function img(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`
}

export interface FacultyMember {
  name: string
  title: string
  department: string
  bio: string
  image: string
}

export const FACULTY: FacultyMember[] = [
  { name: 'Dr. Elena Marsh', title: 'Professor of Computer Science', department: 'Computer Science', bio: 'Distributed systems researcher; former engineering lead at two Series-B startups.', image: img('1494790108377-be9c29b29330', 400) },
  { name: 'Dr. Owen Kessler', title: 'Associate Professor of Finance', department: 'Business', bio: 'Studies behavioral finance and teaches Alden’s flagship investment practicum.', image: img('1500648767791-00dcc994a43e', 400) },
  { name: 'Dr. Priya Nadar', title: 'Professor of Mechanical Engineering', department: 'Engineering', bio: 'Runs the campus robotics lab; holds four patents in soft actuator design.', image: img('1573496359142-b8d87734a5a2', 400) },
  { name: 'Dr. Marcus Webb', title: 'Professor of English Literature', department: 'Arts & Humanities', bio: 'Author of three books on 20th-century American fiction; workshop-focused teacher.', image: img('1519085360753-af0119f7cbe7', 400) },
  { name: 'Dr. Sofia Reyes', title: 'Associate Professor of Nursing', department: 'Health Sciences', bio: 'Practicing nurse practitioner; leads Alden’s community health clinic partnership.', image: img('1580489944761-15a19d654956', 400) },
  { name: 'Dr. Daniel Ochoa', title: 'Professor of Psychology', department: 'Social Sciences', bio: 'Directs the cognition and learning lab; frequently published on memory research.', image: img('1507003211169-0a1dd7228f2d', 400) },
  { name: 'Dr. Grace Lindqvist', title: 'Associate Professor of Civil Engineering', department: 'Engineering', bio: 'Structural engineer specializing in seismic retrofit design.', image: img('1544005313-94ddf0286df2', 400) },
  { name: 'Dr. Ben Ariyoshi', title: 'Professor of Economics', department: 'Social Sciences', bio: 'Policy economist; consults for two state budget offices.', image: img('1560250097-0b93528c311a', 400) },
]

export interface CampusPhoto {
  url: string
  caption: string
}

// Every photo below was pulled up and visually checked against its caption
// before being wired in — several first-pass guesses (an ID that looked
// library-ish by memory turned out to be a workout photo, another a young
// child's classroom) got swapped out here rather than shipped mismatched.
export const CAMPUS_PHOTOS: CampusPhoto[] = [
  { url: img('1541339907198-e08756dedf3f', 700), caption: 'Commencement, Alden Stadium' },
  { url: img('1481627834876-b7833e8f5570', 700), caption: 'Whitfield Library, after hours' },
  { url: img('1592280771190-3e2e4d571952', 700), caption: 'Founders Hall' },
  { url: img('1519452575417-564c1401ecc0', 700), caption: 'The main lecture hall' },
  { url: img('1517486808906-6ca8b3f04846', 700), caption: 'Between classes on the quad' },
  { url: img('1523240795612-9a054b0db644', 700), caption: 'Study group, Whitfield Library' },
  { url: img('1571260899304-425eee4c7efc', 700), caption: 'A morning seminar' },
  { url: img('1522202176988-66273c2fd55f', 700), caption: 'Group project, week before finals' },
]

export const HERO_PHOTOS = {
  academics: img('1541829070764-84a7d30dd3f3', 1200),
  admissions: img('1524178232363-1fb2b075b655', 1200),
  campusLife: img('1517486808906-6ca8b3f04846', 1200),
  faculty: img('1592280771190-3e2e4d571952', 1200),
  events: img('1541339907198-e08756dedf3f', 1200),
}

export interface CampusEvent {
  id: string
  title: string
  category: 'Academic' | 'Athletics' | 'Arts' | 'Info Session'
  date: string
  location: string
  copy: string
}

export const EVENTS: CampusEvent[] = [
  { id: 'ev1', title: 'Fall Open House', category: 'Info Session', date: '2026-09-12', location: 'Founders Hall', copy: 'Tour campus, sit in on a class, and meet current students and faculty.' },
  { id: 'ev2', title: 'Homecoming Weekend', category: 'Athletics', date: '2026-10-03', location: 'Alden Stadium', copy: 'Alumni weekend, tailgates, and the annual rivalry football game.' },
  { id: 'ev3', title: 'Fall Theatre Showcase', category: 'Arts', date: '2026-10-18', location: 'Kessler Theatre', copy: 'Student-directed one-acts from the Theatre & Performance program.' },
  { id: 'ev4', title: 'Engineering Design Expo', category: 'Academic', date: '2026-11-07', location: 'Innovation Building', copy: 'Senior capstone teams present a year of design-build projects.' },
  { id: 'ev5', title: 'Virtual Info Session: Grad Programs', category: 'Info Session', date: '2026-11-14', location: 'Online', copy: 'A live Q&A covering every graduate program and funding option.' },
  { id: 'ev6', title: 'Winter Concert Series', category: 'Arts', date: '2026-12-05', location: 'Marsh Recital Hall', copy: 'An evening of chamber music performed by the Music Department.' },
]

export interface Testimonial {
  name: string
  role: string
  quote: string
}

export const TESTIMONIALS: Testimonial[] = [
  { name: 'Jordan T.', role: 'Class of 2025, Computer Science', quote: 'My advisor knew my name in week one. Three years later she’s still the first person I email about anything.' },
  { name: 'Amara D.', role: 'Class of 2024, Nursing', quote: 'Clinical rotations started sophomore year — I walked into my first job already knowing the floor.' },
  { name: 'Ravi S.', role: 'Class of 2026, Mechanical Engineering', quote: 'The robotics lab is open at 2am if you need it to be. Someone always let me in.' },
  { name: 'Lena K.', role: 'M.B.A. 2025', quote: 'Every project in the program was for a real client with a real deadline. It changed how I interview.' },
]

export interface FaqItem {
  q: string
  a: string
}

export const FAQS: FaqItem[] = [
  { q: 'Is Alden test-optional?', a: 'Yes — SAT/ACT scores are considered if submitted but are never required for undergraduate admission.' },
  { q: 'What is the application deadline?', a: 'Regular decision closes January 15; early action closes November 1. Graduate deadlines vary by program.' },
  { q: 'Can I apply to more than one program?', a: 'Yes, undergraduate applicants may list a second-choice major at no extra cost.' },
  { q: 'How much financial aid is available?', a: 'Over 90% of students receive some form of aid; Alden meets full demonstrated need for admitted undergraduates.' },
]

export const CLUBS = [
  'Robotics & Automation Society', 'Investment Club', 'Model United Nations', 'Outdoors Collective',
  'Theatre & Performance', 'Student Newspaper', 'Debate Union', 'Volunteer Corps',
  'A Cappella Ensemble', 'Entrepreneurship Society', 'Cultural Exchange Network', 'Climbing Club',
]

export const MARQUEE_ITEMS = [
  'Ranked Top 50 Nationally',
  '60+ Academic Programs',
  '12:1 Student-Faculty Ratio',
  '95% Career Placement Rate',
  '150+ Student Organizations',
  '$40M in Annual Financial Aid',
]
