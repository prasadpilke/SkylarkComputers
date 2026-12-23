export type Policy = { title: string; intro: string; sections: { h: string; p: string[] }[] };

// Plain-language drafts. The owner must review these before launch.
export const policies: Record<"privacy" | "terms" | "refund" | "placement-support", Policy> = {
  privacy: {
    title: "Privacy policy",
    intro: "What we collect when you use this website and why.",
    sections: [
      { h: "What we collect", p: ["Your name, mobile number, email address, chosen course and any message you write in a form."] },
      { h: "Why", p: ["To answer your enquiry, arrange a demo, send a syllabus you asked for or respond to a mentorship request. We ask for your consent on every form."] },
      { h: "Email code", p: ["We email you a one-time code to confirm the email address is yours. It does not confirm your mobile number; we confirm that by calling."] },
      { h: "Where it goes", p: ["Your enquiry is delivered by email to the institute through Gmail. A hosting provider runs the site and a database service holds short-lived counters that prevent abuse. We do not sell your details."] },
      { h: "Map on the contact page", p: ["The contact page shows a Google Map. Loading it sends your browser details to Google, which may set its own cookies."] },
      { h: "Preferences", p: ["If you choose a batch timing or learning mode, it is included with your enquiry."] },
      { h: "Your choices", p: ["Write to us to see, correct or delete the details you sent."] },
    ],
  },
  terms: {
    title: "Terms of use",
    intro: "The basics of using this website.",
    sections: [
      { h: "Information on this site", p: ["Course outlines are a guide. Modules, batches and fees are confirmed in writing when you enrol."] },
      { h: "Fair use", p: ["Do not send false details, automated requests or another person's contact information through our forms."] },
      { h: "Ownership", p: ["The content and design of this site belong to Skylark Computer unless stated. Product names belong to their owners."] },
    ],
  },
  refund: {
    title: "Refund policy",
    intro: "Ask for the refund terms in writing before you pay any fee.",
    sections: [
      { h: "Before you pay", p: ["The admissions desk will give you the fee, instalment dates and refund conditions for your batch in writing."] },
      { h: "Asking for a refund", p: ["Send a written request by email with your name, course, batch and payment receipt. We will reply in writing."] },
    ],
  },
  "placement-support": {
    title: "Placement support policy",
    intro: "What our placement support covers, and what it does not.",
    sections: [
      { h: "What we do", p: ["We help you prepare for aptitude, technical, group discussion and HR rounds, review your resume and guide your applications."] },
      { h: "What we do not promise", p: ["We do not guarantee a job, an interview or a salary. Employers make hiring decisions."] },
      { h: "Your part", p: ["Attend your classes, complete the internship project and give truthful information to employers."] },
      { h: "No payment for offers", p: ["We will never ask you to pay in exchange for a job offer."] },
    ],
  },
};
