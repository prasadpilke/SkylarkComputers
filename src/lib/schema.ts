import { z } from "zod";
import { courses } from "@/data/courses";

export const FORM_TYPES = ["registration", "enquiry", "demo", "mentorship", "syllabus"] as const;
export type FormType = (typeof FORM_TYPES)[number];
export const TIMINGS = ["Morning (8 AM to 12 PM)", "Afternoon (12 PM to 4 PM)", "Evening (4 PM to 8 PM)", "Weekend"] as const;
export const MODES = ["Classroom in Nigdi", "Live hybrid (online)"] as const;

const clean = (v: string) => v.replace(/<[^>]*>/g, "").replace(/[<>]/g, "").trim();
const slugs = courses.map((c) => c.slug);

export const detailsSchema = z.object({
  formType: z.enum(FORM_TYPES),
  name: z.string().max(60).transform((v) => clean(v).replace(/\s+/g, " ")).pipe(z.string().min(2, "Enter your full name")),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
  email: z.string().trim().toLowerCase().max(120).pipe(z.email("Enter a valid email address")),
  course: z.string().max(80).refine((v) => v === "" || slugs.includes(v), "Choose a course from the list"),
  message: z.string().max(600).transform(clean).default(""),
  consent: z.literal(true, "Please agree to be contacted"),
  website_url: z.string().max(200).default(""),
  timing: z.enum(["", ...TIMINGS]).default(""),
  mode: z.enum(["", ...MODES]).default(""),
}).refine((d) => d.formType !== "syllabus" || d.course !== "", { message: "Choose a course", path: ["course"] });

export const verifySchema = detailsSchema.and(z.object({
  token: z.string().min(10).max(800),
  otp: z.string().regex(/^\d{6}$/, "Enter the 6-digit code"),
}));

export type Details = z.output<typeof detailsSchema>;
