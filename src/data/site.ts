/**
 * Single source of truth for all website content.
 * Replace demo values here once the gym owner confirms real information.
 */

export const business = {
  name: "VIBEHOUSE FITNESS",
  addressLines: ["Drona Tower, 1 Municipal Road", "EC Road, Dalanwala", "Dehradun, Uttarakhand 248001, India"],
  addressShort: "Drona Tower, 1 Municipal Road, EC Road, Dalanwala, Dehradun, Uttarakhand 248001, India",
  instagramUrl: "https://www.instagram.com/vibehousefitness/",
  // VERIFY BEFORE PRODUCTION
  phoneDisplay: "+91 92588 58721",
  phoneHref: "tel:+919258858721",
  whatsappNumber: "919258858721",
  mapsUrl: "https://www.google.com/maps/place/VIBEHOUSE+FITNESS/@30.3207254,78.0512647,17z",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=VIBEHOUSE+FITNESS%2C+Drona+Tower%2C+EC+Road%2C+Dehradun",
  mapEmbedUrl:
    "https://www.google.com/maps?q=VIBEHOUSE+FITNESS,+Drona+Tower,+EC+Road,+Dehradun&ll=30.3207254,78.0512647&z=16&output=embed",
  coordinates: "30.3207° N, 78.0512° E",
};

export const whatsappLink = (text = "Hello VIBEHOUSE FITNESS! I would like to know more about your membership plans.") =>
  `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "facilities", label: "Facilities" },
  { id: "trainers", label: "Trainers" },
  { id: "membership", label: "Membership" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export type Facility = {
  title: string;
  short: string;
  description: string;
  focus: string[];
  image: number;
  alt: string;
  position?: string;
};

export const facilities: Facility[] = [
  {
    title: "Strength Training",
    short: "Strength",
    description:
      "Build a stronger base with compound lifts, progressive overload and the patience to get the technique right first.",
    focus: ["Compound lifts", "Progressive overload", "Technique"],
    image: 5327533,
    alt: "Athlete lifting a loaded barbell at a rack in a dimly lit gym",
    position: "68% center",
  },
  {
    title: "Cardio Zone",
    short: "Cardio",
    description:
      "Raise your work capacity with steady-state sessions or intervals that fit around your lifting and your goals.",
    focus: ["Endurance", "Intervals", "Warm-up"],
    image: 3888343,
    alt: "Man training on a treadmill in a fitness centre",
    position: "70% center",
  },
  {
    title: "Free Weights",
    short: "Free Weights",
    description:
      "Dumbbells and barbells that ask more of your stabilisers, your balance and your focus on every single rep.",
    focus: ["Dumbbells", "Barbells", "Control"],
    image: 4164463,
    alt: "Rows of dumbbells arranged on a rack",
  },
  {
    title: "Functional Training",
    short: "Functional",
    description:
      "Train the way you move. Ropes, carries, jumps and bodyweight work for conditioning you can feel outside the gym.",
    focus: ["Conditioning", "Mobility", "Core"],
    image: 40405167,
    alt: "Athlete working with battle ropes in a cloud of chalk",
    position: "center 40%",
  },
  {
    title: "Personal Training",
    short: "Personal",
    description:
      "One-to-one guidance that starts with where you are today, then plans the next step with you.",
    focus: ["Goal setting", "Form coaching", "Accountability"],
    image: 33846716,
    alt: "Trainer guiding a member through a dumbbell curl",
    position: "40% center",
  },
];

export const trainers = [
  {
    name: "Demo Coach 01",
    role: "Strength Coaching",
    note: "Sample profile. Real trainer name, photo and bio to be added.",
    image: 29793975,
    alt: "Stock photo of a male fitness model holding dumbbells",
  },
  {
    name: "Demo Coach 02",
    role: "Functional Training",
    note: "Sample profile. Real trainer name, photo and bio to be added.",
    image: 39134632,
    alt: "Stock photo of a female athlete with hand wraps",
  },
  {
    name: "Demo Coach 03",
    role: "Personal Training",
    note: "Sample profile. Real trainer name, photo and bio to be added.",
    image: 32695885,
    alt: "Stock photo of a fitness coach standing in a gym",
  },
  {
    name: "Demo Coach 04",
    role: "Conditioning",
    note: "Sample profile. Real trainer name, photo and bio to be added.",
    image: 13197535,
    alt: "Stock photo of a female athlete performing a dumbbell squat",
  },
];

export type PlanId = "monthly" | "quarterly" | "annual";

export const plans: {
  id: PlanId;
  name: string;
  months: number;
  price: number;
  tagline: string;
  features: string[];
  recommended?: boolean;
}[] = [
  {
    id: "monthly",
    name: "Monthly",
    months: 1,
    price: 1800,
    tagline: "Try the routine. Find your rhythm.",
    features: ["Gym floor access", "Cardio and free weights", "Induction walkthrough"],
  },
  {
    id: "quarterly",
    name: "Quarterly",
    months: 3,
    price: 4800,
    tagline: "Long enough to see real habits form.",
    features: ["Everything in Monthly", "Functional training area", "Starter training plan", "Monthly progress check-in"],
    recommended: true,
  },
  {
    id: "annual",
    name: "Annual",
    months: 12,
    price: 15000,
    tagline: "For those who are done starting over.",
    features: ["Everything in Quarterly", "Quarterly plan refresh", "Body composition check-ins", "Membership pause option"],
  },
];

export const formatINR = (value: number) => `₹${Math.round(value).toLocaleString("en-IN")}`;

export type GalleryCategory = "Lifting" | "The Floor" | "Conditioning";

export const gallery: { image: number; alt: string; category: GalleryCategory; span: string }[] = [
  { image: 12652601, alt: "Lifter driving a heavy deadlift off the floor", category: "Lifting", span: "col-span-2 row-span-2" },
  { image: 29392549, alt: "Dumbbell rack beneath an industrial staircase", category: "The Floor", span: "row-span-2" },
  { image: 2261481, alt: "Loaded barbell resting on rubber flooring", category: "The Floor", span: "" },
  { image: 38641856, alt: "Athlete setting up a deadlift under red lighting", category: "Lifting", span: "row-span-2" },
  { image: 40405168, alt: "Athlete mid-set with battle ropes", category: "Conditioning", span: "row-span-2" },
  { image: 17944268, alt: "Overhead press captured in black and white", category: "Lifting", span: "col-span-2" },
  { image: 28978375, alt: "Barbells and kettlebells stored by a staircase", category: "The Floor", span: "" },
  { image: 7671467, alt: "Heavy training rope coiled over a tyre", category: "Conditioning", span: "col-span-2" },
  { image: 29392546, alt: "Training machines reflected in a mirror under teal light", category: "The Floor", span: "col-span-2" },
  { image: 4720777, alt: "Focused athlete gripping a barbell before a pull", category: "Conditioning", span: "col-span-2" },
];

/** Placeholder testimonials. These are NOT real reviews. */
export const testimonials = [
  {
    quote:
      "This space is reserved for a genuine member story: what brought them in, how training feels now, and what keeps them coming back.",
    name: "Member Name",
    detail: "Membership type · Joined month/year",
  },
  {
    quote:
      "A second placeholder, ideally from a first-time gym goer describing their early weeks and the guidance they received on the floor.",
    name: "Member Name",
    detail: "Beginner journey · Placeholder",
  },
  {
    quote:
      "A third placeholder for an experienced lifter talking about their training routine, the atmosphere and the progress they are chasing.",
    name: "Member Name",
    detail: "Strength training · Placeholder",
  },
];
