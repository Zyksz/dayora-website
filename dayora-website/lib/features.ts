import {
  CalendarHeart, Timer, Palette, Store, UsersRound, Contact, ListChecks,
  MapPinned, BookHeart, RefreshCw, WandSparkles, SlidersHorizontal, Mail,
  type LucideIcon
} from "lucide-react";

export type Tint = "peach" | "lavender" | "yellow" | "mint" | "blue" | "rose";

export type Feature = {
  slug: string;
  number: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  tint: Tint;
  /** Size of the tile in the home bento grid. */
  size: "wide" | "tall" | "normal";
};

/** The 12 product modules plus Card Studio, from the product blueprint. */
export const features: Feature[] = [
  {
    slug: "special-days", number: "01", tag: "Special days", icon: CalendarHeart, tint: "peach", size: "wide",
    title: "Never miss a reason to celebrate.",
    description: "Birthdays, anniversaries, festivals, firsts and your own wonderfully random traditions — every date gets its own little spotlight.",
    points: ["Any kind of occasion, with categories and colours", "Repeat yearly, monthly or on custom rules", "Gentle reminders days, hours or minutes ahead"]
  },
  {
    slug: "countdowns", number: "02", tag: "Calendar & countdowns", icon: Timer, tint: "lavender", size: "normal",
    title: "A countdown for the butterflies.",
    description: "Count down to the big day, or count up from the moment everything changed.",
    points: ["Countdowns and count-ups", "Month, week and agenda views", "Home-screen widgets"]
  },
  {
    slug: "theme-studio", number: "03", tag: "Theme Studio", icon: Palette, tint: "rose", size: "tall",
    title: "A little more you in every pixel.",
    description: "Colours, fonts, card shapes and layouts — make the whole app feel like your corner of the world.",
    points: ["Live preview while you design", "Export and import .dayora themes", "Seasonal looks in one tap"]
  },
  {
    slug: "marketplace", number: "04", tag: "Theme Marketplace", icon: Store, tint: "yellow", size: "normal",
    title: "Borrow a little style.",
    description: "Discover, install and share themes made by the Dayora community.",
    points: ["Browse by mood and season", "One-tap install", "Publish your own creations"]
  },
  {
    slug: "shared-spaces", number: "05", tag: "Shared spaces", icon: UsersRound, tint: "mint", size: "wide",
    title: "Some moments are made to be shared.",
    description: "Couple, Family and Friends modes give your favourite people a shared calendar, shared plans and shared memories.",
    points: ["Couple, Family and Friends modes", "Shared calendar and checklists", "Roles and privacy you control"]
  },
  {
    slug: "people", number: "06", tag: "Relationships", icon: Contact, tint: "blue", size: "normal",
    title: "Keep your favourite people close.",
    description: "Profiles for the people you love, with their dates, likes and your story together on a timeline.",
    points: ["People profiles and gift notes", "Relationship timeline", "Never forget a favourite thing"]
  },
  {
    slug: "planning", number: "07", tag: "Event planning", icon: ListChecks, tint: "yellow", size: "normal",
    title: "Make plans feel like play.",
    description: "Checklists, gift tracking and budgets in one tidy workspace for every occasion.",
    points: ["Checklists and to-dos", "Gift tracker", "Budget tracker"]
  },
  {
    slug: "places", number: "08", tag: "Places & journeys", icon: MapPinned, tint: "blue", size: "wide",
    title: "Pin the places that stay with you.",
    description: "Save meaningful spots on a map and turn a list of places into a lovely city walk, one stop at a time.",
    points: ["Map pins for memories and plans", "Place search", "City-walk route planning"]
  },
  {
    slug: "memories", number: "09", tag: "Memories & diary", icon: BookHeart, tint: "rose", size: "tall",
    title: "A scrapbook for real life.",
    description: "Photos, videos, notes and little stories, gathered into collections and a timeline.",
    points: ["Photo and video memories", "Diary and journal entries", "Collections and timeline"]
  },
  {
    slug: "card-studio", number: "10", tag: "Card Studio", icon: Mail, tint: "peach", size: "tall",
    title: "Cards that pop — literally.",
    description: "Design flat, folded, envelope and 3D pop-up cards, then send them with a link that plays the animation.",
    points: ["Flat, folded, envelope and pop-up cards", "Templates from the community", "Share a link that opens with a flourish"]
  },
  {
    slug: "sync", number: "11", tag: "Sync & sharing", icon: RefreshCw, tint: "mint", size: "normal",
    title: "Everywhere you are.",
    description: "Multi-device sync, calendar import and export, and your data is always yours to take.",
    points: ["Sync across devices", "Import and export calendars", "Full data export"]
  },
  {
    slug: "ai", number: "12", tag: "AI assistant", icon: WandSparkles, tint: "lavender", size: "normal",
    title: "Big ideas, minus the panic.",
    description: "Event ideas, gift inspiration, itineraries and gentle summaries of your memories.",
    points: ["AI event assistant", "Gift and itinerary ideas", "AI memory summaries"]
  },
  {
    slug: "personalisation", number: "13", tag: "Personalisation", icon: SlidersHorizontal, tint: "peach", size: "wide",
    title: "Your app, your rules.",
    description: "Widgets, privacy controls and settings that let Dayora fit quietly into your life.",
    points: ["Home-screen widgets", "Privacy and lock options", "Account and notification controls"]
  }
];

export const tiers = [
  { name: "Free", blurb: "Everything you need to start", items: ["Events & calendar", "Basic countdowns", "Basic themes", "A few card templates"] },
  { name: "Plus", blurb: "More room to make it yours", items: ["Advanced customisation", "More memories", "Extra widgets", "More card templates"] },
  { name: "Couple", blurb: "For the two of you", items: ["Shared calendar", "Relationship timeline", "Shared albums", "Shared planning"], featured: true },
  { name: "Family", blurb: "Everyone in one place", items: ["Multiple members", "Family calendar", "Shared planning"] },
  { name: "Premium", blurb: "All the magic", items: ["AI features", "Advanced exports", "Premium themes & templates", "Pop-up card effects", "More storage"] },
  { name: "Creator", blurb: "Share your style", items: ["Publish themes & cards", "Creator profile", "Marketplace analytics"] }
];
