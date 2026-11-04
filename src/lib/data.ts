import home from "@/assets/p-home.jpg";
import apartment from "@/assets/p-apartment.jpg";
import commercial from "@/assets/p-commercial.jpg";
import estate from "@/assets/p-estate.jpg";
import land from "@/assets/p-land.jpg";
import invest from "@/assets/p-invest.jpg";
import hero from "@/assets/hero.jpg";
import intro from "@/assets/intro.jpg";
import cta from "@/assets/cta.jpg";
import interior from "@/assets/interior.jpg";
import mansion from "@/assets/mansion.jpg";

export const CATEGORIES = [
  "Luxury Homes",
  "Apartments",
  "Commercial Properties",
  "Residential Estates",
  "Land and Plots",
  "Investment Properties",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type Property = {
  id: string;
  name: string;
  location: string;
  category: Category;
  mode: "buy" | "rent";
  price: number;
  beds: number;
  baths: number;
  size: number;
  status: "Available" | "Under Offer" | "Coming Soon";
  images: string[];
  description: string;
  features: string[];
};

// DEMONSTRATION LISTINGS ONLY — replace with verified properties.
export const PROPERTIES: Property[] = [
  { id: "hillcrest-residence", name: "The Hillcrest Residence", location: "Coastal Heights", category: "Luxury Homes", mode: "buy", price: 2450000, beds: 5, baths: 6, size: 6200, status: "Available", images: [hero, interior, cta], description: "A cliffside contemporary residence with an infinity pool, panoramic sea views and warm stone-and-timber interiors.", features: ["Infinity pool", "Sea views", "Smart home", "Wine cellar", "4-car garage"] },
  { id: "skyline-penthouse", name: "Skyline Penthouse", location: "City Centre", category: "Apartments", mode: "rent", price: 8500, beds: 3, baths: 3, size: 2400, status: "Available", images: [apartment, interior, invest], description: "A full-floor penthouse with floor-to-ceiling glazing and sweeping skyline views.", features: ["Concierge", "Private lift", "Gym access", "Two parking bays"] },
  { id: "meridian-tower", name: "Meridian Office Tower", location: "Business District", category: "Commercial Properties", mode: "rent", price: 32000, beds: 0, baths: 8, size: 18000, status: "Under Offer", images: [commercial, invest], description: "Grade-A office floors with flexible plates, excellent transport links and modern services.", features: ["Grade-A spec", "Raised floors", "24/7 security", "EV charging"] },
  { id: "ashford-park-estate", name: "Ashford Park Estate", location: "Northern Suburbs", category: "Residential Estates", mode: "buy", price: 1150000, beds: 4, baths: 4, size: 4100, status: "Available", images: [estate, home, interior], description: "Family homes within a gated, landscaped estate with a lake, walking trails and controlled access.", features: ["Gated community", "Lake views", "Private garden", "Clubhouse"] },
  { id: "valley-view-plot", name: "Valley View Land", location: "Greenfield Valley", category: "Land and Plots", mode: "buy", price: 380000, beds: 0, baths: 0, size: 43560, status: "Coming Soon", images: [land, estate], description: "A gently sloping one-acre plot with open valley views, suited to a private residence.", features: ["1 acre", "Road access", "Utilities nearby", "Survey available"] },
  { id: "linden-apartments", name: "Linden Court Apartments", location: "Riverside", category: "Investment Properties", mode: "buy", price: 5200000, beds: 24, baths: 24, size: 26000, status: "Available", images: [invest, apartment], description: "A modern 24-unit residential block positioned for long-term rental income.", features: ["24 units", "Balconies", "Lift access", "Bike storage"] },
  { id: "willow-house", name: "Willow Manor", location: "Oak Ridge", category: "Luxury Homes", mode: "rent", price: 12000, beds: 5, baths: 5, size: 5400, status: "Available", images: [mansion, interior, home], description: "A contemporary family home with landscaped gardens and generous entertaining spaces.", features: ["Landscaped garden", "Home office", "Double garage", "Outdoor kitchen"] },
];

export const LOCATIONS = Array.from(new Set(PROPERTIES.map((p) => p.location)));

export function formatPrice(p: Property) {
  const s = "$" + p.price.toLocaleString("en-US");
  return p.mode === "rent" ? `${s} / month` : s;
}

export const ARTICLES = [
  { slug: "investment-basics", category: "Real Estate Investment", date: "Oct 21, 2026", title: "Building a Property Portfolio with Patience", intro: "Why long-term thinking, diligence and diversification matter more than timing the market.", image: invest },
  { slug: "first-home", category: "Buying Your First Home", date: "Oct 08, 2026", title: "A Calm Guide to Buying Your First Home", intro: "From budgeting and viewings to verification and documentation — what to expect at each step.", image: home },
  { slug: "commercial", category: "Commercial Property", date: "Sep 26, 2026", title: "What Businesses Should Look for in Office Space", intro: "Location, flexibility and lease terms: the factors that shape a sound commercial decision.", image: commercial },
  { slug: "land", category: "Land Acquisition", date: "Sep 12, 2026", title: "Due Diligence Before Acquiring Land", intro: "Title checks, zoning, access and surveys — the essentials before committing to a plot.", image: land },
  { slug: "ownership", category: "Property Ownership", date: "Aug 30, 2026", title: "Protecting Value Through Thoughtful Maintenance", intro: "How planned upkeep preserves comfort today and value for years to come.", image: interior },
  { slug: "market", category: "Market Education", date: "Aug 14, 2026", title: "Reading the Property Market Without the Noise", intro: "Understanding supply, demand and pricing signals in plain terms.", image: apartment },
];

export const IMAGES = { hero, intro, cta };

export const CONTACT = {
  email: "info@thornvellassets.com",
  phone: "+1 (000) 000-0000",
  whatsapp: "10000000000",
  address: "Office address to be confirmed",
};
