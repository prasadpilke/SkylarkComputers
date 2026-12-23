import type { Status } from "./status";

const absolute = (u: string) => (u.includes("://") ? u : `https://${u}`).replace(/\/$/, "");

export const site = {
  name: "Skylark Computer",
  established: 2007,
  trained: "10,000+",
  /** Optional. Until it is set, a Cloudflare Pages build uses its own deployment address. */
  url: absolute(process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || "http://localhost:3000"),
  phone: "+91 7499599368",
  phoneHref: "tel:+917499599368",
  whatsappHref: "https://wa.me/917499599368",
  email: "skylarkcompeducation@gmail.com",
  address: "ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi, Pune, India - 411044",
  street: "ABC Junction, 03, Sector-26, Plot H-9, Pradhikaran, Nigdi",
  city: "Pune",
  postalCode: "411044",
  mapEmbed: "https://www.google.com/maps?q=ABC+Junction+Sector-26+Pradhikaran+Nigdi+Pune+411044&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=ABC+Junction+Sector-26+Pradhikaran+Nigdi+Pune+411044",
  googleSearch: "https://www.google.com/maps/search/?api=1&query=Skylark+Computer+Nigdi+Pune",
  /** Owner supplies these. Empty values are not rendered. */
  googleReviewUrl: "",
  campusVideoUrl: "",
  /** Owner-supplied figures shown on the home page. Confirm before launch (CONTENT_TODO.md). */
  partners: 50,
  tracks: 7,
  googleRating: 4.9,
  social: { facebook: "", instagram: "", youtube: "", linkedin: "", x: "", telegram: "" },
  hours: { status: "verified" as Status, rows: [{ days: "Monday to Saturday", time: "8:00 AM to 8:00 PM" }] },
  enquiryPopup: { intervalMs: 60_000, maxPerSession: 3 },
};

export const nav = [
  { href: "/courses", label: "IT Courses" },
  { href: "/placements", label: "Placements" },
  { href: "/internships", label: "Internships" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const policyLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund", label: "Refund" },
  { href: "/placement-support", label: "Placement Support" },
];
