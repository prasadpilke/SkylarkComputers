import { z } from "zod";
import { courses } from "@/data/courses";

export const FORM_TYPES = ["callback", "registration", "syllabus", "demo"] as const;
export type FormType = (typeof FORM_TYPES)[number];
export const TIMINGS = ["Morning (8 AM to 12 PM)", "Afternoon (12 PM to 4 PM)", "Evening (4 PM to 8 PM)", "Weekend"] as const;
export const MODES = ["Classroom in Nigdi", "Live hybrid (online)"] as const;

const clean = (v: string) => v.replace(/<[^>]*>/g, "").replace(/[<>]/g, "").trim();
const line = (v: string) => clean(v).replace(/\s+/g, " ");
const slugs = courses.map((c) => c.slug);

const fields = {
  formType: z.enum(FORM_TYPES),
  name: z.string().max(60).transform(line).pipe(z.string().min(2, "Enter your full name")),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
  email: z.string().trim().toLowerCase().max(120).pipe(z.email("Enter a valid email address")),
  course: z.string().max(80).refine((v) => v === "" || slugs.includes(v), "Choose a course from the list").default(""),
  batchPreference: z.enum(["", ...TIMINGS]).default(""),
  learningMode: z.enum(["", ...MODES]).default(""),
  message: z.string().max(600).transform(clean).default(""),
  consent: z.literal(true, "Please agree to be contacted"),
  website_url: z.string().max(200).default(""),
};
const needsCourse = (d: { formType: FormType; course: string }) => d.formType !== "syllabus" || d.course !== "";
const chooseCourse = { message: "Choose a course", path: ["course"] };

/** Checked in the browser, and again before a code is emailed. */
export const detailsSchema = z.object(fields).refine(needsCourse, chooseCourse);

/** The finished form. `token` and `otp` are empty for a student who verified earlier and still has the cookie. */
export const leadSchema = z.object({
  ...fields,
  token: z.string().max(800).default(""),
  otp: z.string().regex(/^(\d{6})?$/, "Enter the 6-digit code").default(""),
  pageSource: z.string().max(200).transform(line).default(""),
}).refine(needsCourse, chooseCourse);

export type Lead = z.output<typeof leadSchema>;
