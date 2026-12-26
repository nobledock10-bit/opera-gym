export const GYM_INFO = {
  name: "OPERA GYM",
  shortName: "OPERA",
  tagline: "Disciplined training in the quiet of Malad East.",
  description:
    "A minimalist strength, conditioning, and personal training studio near Oberoi Mall, Malad East, Mumbai. Calibrated equipment, small coaching ratios, zero distraction.",
  city: "Mumbai",
  neighborhood: "Malad East",
  address: "Near Oberoi Mall, Western Express Highway, Malad East, Mumbai 400097",
  phoneRaw: "918850616546",
  phoneLocal: "8850616546",
  phoneDisplay: "+91 88506 16546",
  instagramHandle: "btwitsomi",
  instagramUrl: "https://instagram.com/btwitsomi",
  hoursShort: "Mon – Sat · 10:00 AM – 10:00 PM",
  hoursDetail: [
    { days: "Monday – Saturday", time: "10:00 AM – 10:00 PM" },
    { days: "Sunday", time: "Closed (Holiday)" },
  ],
  coordinates: {
    lat: 19.1738,
    lng: 72.8606,
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Oberoi+Mall+Malad+East+Mumbai",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Oberoi+Mall,+Malad+East,+Mumbai&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${GYM_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export interface FacilityZone {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  areaSqFt: string;
  description: string;
  equipment: string[];
  span?: "wide" | "normal";
}

export const FACILITIES: FacilityZone[] = [
  {
    id: "main-floor",
    index: "01",
    title: "Main Studio Floor",
    subtitle: "Natural light, clean geometry",
    image: "/images/facility-cardio.jpg",
    alt: "Bright minimalist Opera Gym main floor with spin bikes, dumbbells, and strength machines",
    areaSqFt: "2,200 sq ft",
    description:
      "Uncluttered sightlines and commercial-grade matte equipment arranged on a strict layout grid for uninterrupted sessions.",
    equipment: [
      "Dual adjustable cable columns",
      "Plate-loaded leg press & hack squat",
      "Upright spin bikes & rower bays",
      "Full-length posture & form mirrors",
    ],
    span: "wide",
  },
  {
    id: "strength-racks",
    index: "02",
    title: "Strength & Power Racks",
    subtitle: "Barbell foundations",
    image: "/images/facility-strength.jpg",
    alt: "Steel power racks with calibrated bumper plates on shock-absorbing gym floor",
    areaSqFt: "1,400 sq ft",
    description:
      "Dedicated lifting bays engineered for heavy squats, presses, and deadlifts with competition-spec knurling and calibrated bumper plates.",
    equipment: [
      "4 heavy-duty power cages",
      "20 kg & 15 kg Olympic barbells",
      "Calibrated urethane bumper plates (1.25–25 kg)",
      "Deadlift sound-dampening platforms",
    ],
  },
  {
    id: "free-weights",
    index: "03",
    title: "Free Weights Gallery",
    subtitle: "Precision iron",
    image: "/images/facility-dumbbells.jpg",
    alt: "Neatly racked rows of matte black dumbbells in Opera Gym",
    areaSqFt: "950 sq ft",
    description:
      "Full urethane dumbbell runs in micro-increments paired with adjustable benches that lock rigidly under heavy loads.",
    equipment: [
      "Urethane dumbbells (2.5–50 kg pairs)",
      "Fixed EZ & straight curl bars",
      "FID commercial benches",
      "Seated preacher & hip-thrust stations",
    ],
  },
  {
    id: "conditioning-rig",
    index: "04",
    title: "Conditioning & Rig Zone",
    subtitle: "Work capacity",
    image: "/images/about-floor.jpg",
    alt: "Functional conditioning area with Concept2 rower, plyo boxes, TRX straps, and heavy bag",
    areaSqFt: "1,100 sq ft",
    description:
      "Engineered for athletic circuits, metabolic conditioning, and guided small-group sessions with generous spacing between stations.",
    equipment: [
      "Concept2 RowErg & assault bikes",
      "Heavy suspension rig & TRX bays",
      "Plyometric boxes (20 / 24 / 30 in)",
      "Heavy boxing bag & battle ropes",
    ],
    span: "wide",
  },
  {
    id: "cardio-deck",
    index: "05",
    title: "Cardio Deck",
    subtitle: "Low-impact endurance",
    image: "/images/facility-architecture.jpg",
    alt: "Row of modern dark commercial treadmills on architectural timber floor",
    areaSqFt: "850 sq ft",
    description:
      "Quiet, cushioned commercial treadmills and ergometers oriented away from visual clutter for focused zone-2 and interval work.",
    equipment: [
      "Slat-belt & cushioned treadmills",
      "Air bikes for peak sprint intervals",
      "Incline & heart-rate telemetry support",
      "Towel & filtered hydration station",
    ],
  },
  {
    id: "kettlebell-mobility",
    index: "06",
    title: "Kettlebell & Mobility Bay",
    subtitle: "Joint health & core stability",
    image: "/images/facility-conditioning.jpg",
    alt: "Athlete performing a kettlebell Turkish get-up for core and shoulder stability",
    areaSqFt: "700 sq ft",
    description:
      "Dedicated mat and kettlebell space for warm-ups, Turkish get-ups, rotational core work, and guided post-lift decompression.",
    equipment: [
      "Cast-iron kettlebells (8–32 kg)",
      "High-density mobility mats",
      "Lacrosse balls, bands & foam rollers",
      "Pull-up & hanging decompression bars",
    ],
  },
];

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  alt: string;
  certifications: string[];
  specialties: string[];
  bio: string;
}

export const TRAINERS: Trainer[] = [
  {
    id: "omkar-deshmukh",
    name: "Omkar Deshmukh",
    role: "Founder & Head Coach",
    experience: "8 yrs experience",
    image: "/images/trainer-1.jpg",
    alt: "Omkar Deshmukh, Founder and Head Strength Coach at Opera Gym",
    certifications: ["CSCS", "Precision Nutrition L1", "ACE-CPT"],
    specialties: ["Strength Progression", "Body Recomposition", "Athletic Conditioning"],
    bio: "Built Opera Gym around calm consistency—evidence-based programming, strict lifting mechanics, and sustainable nutrition tailored to busy Mumbai schedules.",
  },
  {
    id: "rohan-kulkarni",
    name: "Rohan Kulkarni",
    role: "Hypertrophy & Form Specialist",
    experience: "6 yrs experience",
    image: "/images/trainer-2.jpg",
    alt: "Rohan Kulkarni preparing dumbbells for a strength training session",
    certifications: ["NASM-CPT", "K11 Master Trainer"],
    specialties: ["Barbell Biomechanics", "Lean Muscle Gain", "Postural Correction"],
    bio: "Focuses on controlled tempo, progressive overload, and joint-friendly execution so every rep translates into measurable strength and symmetry.",
  },
  {
    id: "meera-nair",
    name: "Meera Nair",
    role: "Mobility, Core & Functional Coach",
    experience: "5 yrs experience",
    image: "/images/trainer-3.jpg",
    alt: "Meera Nair leading a core and mobility conditioning drill",
    certifications: ["FRC Mobility", "EXOS XPS", "RYT-200"],
    specialties: ["Core Stability", "Metabolic Conditioning", "Injury Prevention"],
    bio: "Helps members move without pain through structured mobility flows, kettlebell stability drills, and high-output conditioning blocks.",
  },
];

export interface MembershipPlan {
  id: string;
  name: string;
  badge?: string;
  description: string;
  monthlyPriceINR: number;
  annualMonthlyEquivalentINR: number;
  annualTotalINR: number;
  highlights: string[];
  whatsappLabel: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "essential",
    name: "Essential",
    description: "Unrestricted floor access for independent lifters seeking a quiet, calibrated studio.",
    monthlyPriceINR: 2999,
    annualMonthlyEquivalentINR: 2299,
    annualTotalINR: 27588,
    highlights: [
      "Mon – Sat access (10:00 AM – 10:00 PM)",
      "Full strength, free weights & cardio deck",
      "Initial body composition & movement check",
      "Filtered water & locker access",
    ],
    whatsappLabel: "Start Essential Plan",
  },
  {
    id: "performance",
    name: "Performance",
    badge: "Most Chosen",
    description: "Complete studio access plus structured weekly classes and monthly coach check-ins.",
    monthlyPriceINR: 4999,
    annualMonthlyEquivalentINR: 3799,
    annualTotalINR: 45588,
    highlights: [
      "Everything in Essential",
      "Unlimited weekly guided classes (Mon – Sat)",
      "Monthly macro & calorie target calibration",
      "Bi-weekly progress & form review",
      "Guest pass once per month",
    ],
    whatsappLabel: "Start Performance Plan",
  },
  {
    id: "private",
    name: "1-on-1 Coaching",
    description: "Dedicated personal training with custom programming, nutrition tracking, and accountability.",
    monthlyPriceINR: 12999,
    annualMonthlyEquivalentINR: 10499,
    annualTotalINR: 125988,
    highlights: [
      "Everything in Performance",
      "12 dedicated 1-on-1 coach sessions / month",
      "Custom hypertrophy or fat-loss blueprint",
      "Direct WhatsApp coach check-ins",
      "Priority slot reservation near Oberoi Mall",
    ],
    whatsappLabel: "Book Coaching Consult",
  },
];

export const PLAN_COMPARISON = [
  { feature: "Floor access (Mon – Sat, 10 AM – 10 PM)", essential: true, performance: true, private: true },
  { feature: "Power racks, dumbbells & cardio deck", essential: true, performance: true, private: true },
  { feature: "Locker & towel service", essential: true, performance: true, private: true },
  { feature: "Weekly guided group classes", essential: false, performance: true, private: true },
  { feature: "Monthly calorie & macro review", essential: false, performance: true, private: true },
  { feature: "1-on-1 personal training (12 sessions/mo)", essential: false, performance: false, private: true },
  { feature: "Direct WhatsApp coach accountability", essential: false, performance: false, private: true },
];

export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday";
export type ClassType = "Strength" | "Conditioning" | "Mobility" | "Core" | "Hypertrophy";

export interface ScheduleSession {
  id: string;
  day: DayOfWeek;
  time: string;
  title: string;
  type: ClassType;
  coach: string;
  duration: string;
  capacity: string;
  level: string;
}

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const CLASS_TYPES: ClassType[] = [
  "Strength",
  "Conditioning",
  "Mobility",
  "Core",
  "Hypertrophy",
];

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  { id: "mon-1", day: "Monday", time: "10:30 AM", title: "Foundational Barbell", type: "Strength", coach: "Omkar Deshmukh", duration: "60 min", capacity: "8 spots", level: "All levels" },
  { id: "mon-2", day: "Monday", time: "01:00 PM", title: "Midday Metabolic Circuit", type: "Conditioning", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "Intermediate" },
  { id: "mon-3", day: "Monday", time: "06:30 PM", title: "Upper Body Push / Pull", type: "Hypertrophy", coach: "Rohan Kulkarni", duration: "60 min", capacity: "8 spots", level: "All levels" },
  { id: "mon-4", day: "Monday", time: "08:00 PM", title: "Core & Spine Stability", type: "Core", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "All levels" },

  { id: "tue-1", day: "Tuesday", time: "11:00 AM", title: "Joint Prep & Mobility Flow", type: "Mobility", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "All levels" },
  { id: "tue-2", day: "Tuesday", time: "05:30 PM", title: "Lower Body Strength", type: "Strength", coach: "Omkar Deshmukh", duration: "60 min", capacity: "8 spots", level: "Intermediate" },
  { id: "tue-3", day: "Tuesday", time: "07:30 PM", title: "Row, Sled & Kettlebell", type: "Conditioning", coach: "Omkar Deshmukh", duration: "45 min", capacity: "10 spots", level: "All levels" },

  { id: "wed-1", day: "Wednesday", time: "10:30 AM", title: "Posterior Chain Focus", type: "Strength", coach: "Rohan Kulkarni", duration: "60 min", capacity: "8 spots", level: "All levels" },
  { id: "wed-2", day: "Wednesday", time: "01:30 PM", title: "Controlled Tempo Arms & Back", type: "Hypertrophy", coach: "Rohan Kulkarni", duration: "50 min", capacity: "8 spots", level: "All levels" },
  { id: "wed-3", day: "Wednesday", time: "06:30 PM", title: "Engine Builder Intervals", type: "Conditioning", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "All levels" },
  { id: "wed-4", day: "Wednesday", time: "08:00 PM", title: "Decompression & Stretch", type: "Mobility", coach: "Meera Nair", duration: "45 min", capacity: "12 spots", level: "All levels" },

  { id: "thu-1", day: "Thursday", time: "11:00 AM", title: "Kettlebell Core & Carry", type: "Core", coach: "Omkar Deshmukh", duration: "45 min", capacity: "10 spots", level: "All levels" },
  { id: "thu-2", day: "Thursday", time: "06:00 PM", title: "Hypertrophy Volume Block", type: "Hypertrophy", coach: "Rohan Kulkarni", duration: "60 min", capacity: "8 spots", level: "Intermediate" },
  { id: "thu-3", day: "Thursday", time: "07:45 PM", title: "Thoracic & Hip Mobility", type: "Mobility", coach: "Meera Nair", duration: "45 min", capacity: "12 spots", level: "All levels" },

  { id: "fri-1", day: "Friday", time: "10:30 AM", title: "Compound Power Session", type: "Strength", coach: "Omkar Deshmukh", duration: "60 min", capacity: "8 spots", level: "Intermediate" },
  { id: "fri-2", day: "Friday", time: "05:30 PM", title: "Full Body Athletic Burn", type: "Conditioning", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "All levels" },
  { id: "fri-3", day: "Friday", time: "07:15 PM", title: "Upper Hypertrophy Finisher", type: "Hypertrophy", coach: "Rohan Kulkarni", duration: "60 min", capacity: "8 spots", level: "All levels" },

  { id: "sat-1", day: "Saturday", time: "10:30 AM", title: "Weekend Strength Lab", type: "Strength", coach: "Omkar Deshmukh", duration: "75 min", capacity: "8 spots", level: "All levels" },
  { id: "sat-2", day: "Saturday", time: "12:30 PM", title: "Core & Conditioning Mix", type: "Core", coach: "Meera Nair", duration: "45 min", capacity: "10 spots", level: "All levels" },
  { id: "sat-3", day: "Saturday", time: "05:00 PM", title: "Full-Body Recovery Flow", type: "Mobility", coach: "Meera Nair", duration: "60 min", capacity: "12 spots", level: "All levels" },
];

export const HOME_FAQS = [
  {
    q: "Where is Opera Gym located in Mumbai?",
    a: "We are located in Malad East, right around Oberoi Mall off the Western Express Highway — easy to reach from Goregaon, Kandivali, and Kurar Village.",
  },
  {
    q: "What are your opening hours?",
    a: "Opera Gym operates Monday through Saturday, 10:00 AM to 10:00 PM. We remain closed every Sunday (holiday) for deep sanitation and equipment calibration.",
  },
  {
    q: "Can I book a free trial or gym tour before joining?",
    a: "Yes. Use our trial booking form or tap the WhatsApp button to schedule a complimentary guided tour and trial workout at a time that suits you.",
  },
  {
    q: "Are there annual savings on membership plans?",
    a: "Yes — switching to annual billing lowers your effective monthly rate across Essential, Performance, and 1-on-1 Coaching packages (shown in INR on the Pricing page).",
  },
  {
    q: "Do I need prior gym experience to join?",
    a: "Not at all. Every new member receives an initial movement screen and equipment walkthrough so you start safely with clear, measurable targets.",
  },
  {
    q: "How do I reach the owner directly?",
    a: "Call or message us on WhatsApp at +91 88506 16546, or connect on Instagram at @btwitsomi for quick replies.",
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
