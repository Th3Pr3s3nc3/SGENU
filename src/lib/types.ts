export interface SiteSettings {
  orgName: string;
  shortName: string;
  tagline: string;
  foundedText: string;
  logoUrl: string;
  address: string;
  phones: string[];
  emails: string[];
  officeHours: string;
  socials: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
    tiktok: string;
    youtube: string;
  };
  donationConfig: {
    mtnMomoNumber: string;
    mtnMomoName: string;
    airtelMoneyNumber: string;
    airtelMoneyName: string;
    flutterwavePublicKey: string;
    pesapalPayLink: string;
    bankInstructions: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    imageUrl: string;
    supporterCountText: string;
  };
  mission: {
    eyebrow: string;
    titleLine1: string;
    titleHighlight: string;
    vision: string;
    mission: string;
    story: string;
    imageUrl: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: "Leadership" | "Programs" | "Board" | "Volunteers";
  bio: string;
  photoUrl: string;
  email?: string;
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  order: number;
  active: boolean;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  imageUrl: string;
  icon: "GraduationCap" | "HeartPulse" | "ShieldCheck" | "Briefcase" | "Sparkles";
  badgeColor: string;
  goalUsd: number;
  raisedUsd: number;
  order: number;
  active: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  status: "upcoming" | "past";
  programTag: string;
  summary: string;
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Education" | "Health" | "Skills" | "Community";
  imageUrl: string;
  caption: string;
}

export interface ImpactStat {
  id: string;
  value: string;
  label: string;
  icon: "Users" | "Heart" | "Globe" | "Sparkles";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface ContactSubmission {
  id: string;
  type: "contact" | "volunteer" | "sponsor";
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface DonationRecord {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  amount: number;
  currency: "UGX" | "USD";
  frequency: "one-time" | "monthly";
  programTitle: string;
  method: "MTN Mobile Money" | "Airtel Money" | "Flutterwave (Card / MoMo)" | "Pesapal" | "Bank Transfer";
  reference: string;
  status: "pledged" | "completed";
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface SiteData {
  settings: SiteSettings;
  team: TeamMember[];
  programs: ProgramItem[];
  events: EventItem[];
  gallery: GalleryItem[];
  impactStats: ImpactStat[];
  testimonials: TestimonialItem[];
  submissions: ContactSubmission[];
  donations: DonationRecord[];
  subscribers: NewsletterSubscriber[];
}
