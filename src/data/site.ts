import type { Status } from "./status";

const absolute = (u: string) => (u.includes("://") ? u : `https://${u}`).replace(/\/$/, "");

export const site = {
  name: "Skylark Computer",
  established: 2008,
  trained: "10,000+",
  /** Optional. Until it is set, a Cloudflare Pages build uses the project address, without the "61467029." that each
      deployment gets in front: search engines are told not to index those. */
  url: absolute(process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL?.replace(/\/\/[0-9a-f]{8}\./, "//") || "http://localhost:3000"),
  phone: "+91 7499599368",
  phoneHref: "tel:+917499599368",
  whatsappHref: "https://wa.me/917499599368?text=Hello%20Skylark%20Computer%2C%20I%20would%20like%20information%20about%20courses%2C%20fees%2C%20and%20upcoming%20batches.",
  counselorHref: "https://wa.me/917499599368?text=Hello%20Skylark%20Computer%2C%20I%20would%20like%20to%20talk%20to%20a%20counselor%20about%20upcoming%20courses%20and%20batches.",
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
  
  googleRating: 4.9,
  /** A button is shown once its address is filled in. */
  social: {
    facebook: "https://www.facebook.com/share/1AGYBcdZJf/",
    instagram: "https://www.instagram.com/skylark__computers",
    linkedin: "https://www.linkedin.com/in/skylark-computer-3a019161",
    youtube: "",
    x: "",
    telegram: "",
  },
  hours: { status: "verified" as Status, rows: [{ days: "Monday to Saturday", time: "8:00 AM to 8:00 PM" }] },
  enquiryPopup: { intervalMs: 60_000, maxPerSession: 3 },
};

/** The sections of the single page, in page order. The menus and the scroll tracking follow this list. */
export const nav = [
  { id: "home", href: "/", label: "Home" },
  { id: "courses", href: "/#courses", label: "IT Courses" },
  { id: "internships", href: "/#internships", label: "Internships" },
  { id: "placements", href: "/#placements", label: "Placements" },
  { id: "reviews", href: "/#reviews", label: "Reviews" },
  { id: "about", href: "/#about", label: "About Us" },
  { id: "contact", href: "/#contact", label: "Contact" },
];

export const policyLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund", label: "Refund" },
  { href: "/placement-support", label: "Placement Support" },
];
