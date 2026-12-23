// Placement page data.
// EVERY student, record, story and review below is a made-up SAMPLE that shows the layout.
// The page labels them as samples. Replace with real, permitted details and set sample: false.

export const companies = [
  ["TCS", "tcs"], ["Infosys", "infosys"], ["Capgemini", "capgemini"], ["Persistent", "persistent"], ["Cognizant", "cognizant"], ["Wipro", "wipro"],
  ["Accenture", "accenture"], ["Tech Mahindra", "techmahindra"], ["LTIMindtree", "ltimindtree"], ["KPIT", "kpit"], ["Cybage", "cybage"], ["Zensar", "zensar"],
].map(([name, id]) => ({ name, src: `/logos/${id}.svg` }));
export const logoFor = (name: string) => companies.find((c) => c.name === name)!.src;

export const tracks = ["Software Development", "Java & Spring Boot", "Python & BI Analytics", "Web & Mobile", "Database & SQL"] as const;
export const months = ["Dec 2026", "Nov 2026", "Oct 2026", "Earlier"] as const;

export type Placed = { id: number; name: string; role: string; company: string; month: string; track: (typeof tracks)[number]; sample: boolean };

const rows: [string, string, string, string, number][] = [
  ["Aarav Deshmukh", "Java Developer", "Persistent", "Dec 2026", 1], ["Snehal Kulkarni", "Data Analyst", "Capgemini", "Dec 2026", 2],
  ["Rohan Patil", "Software Engineer", "Infosys", "Dec 2026", 0], ["Priya Sharma", "React Developer", "Cognizant", "Dec 2026", 3],
  ["Omkar Joshi", "SQL Developer", "TCS", "Dec 2026", 4], ["Neha Verma", "Angular Developer", "LTIMindtree", "Dec 2026", 3],
  ["Siddharth Pawar", "Android Developer", "KPIT", "Nov 2026", 3], ["Ananya Deshpande", "BI Analyst Trainee", "Accenture", "Nov 2026", 2],
  ["Tejas Jadhav", "Programmer Analyst", "Cybage", "Nov 2026", 0], ["Pooja Shinde", "Spring Boot Developer", "Tech Mahindra", "Nov 2026", 1],
  ["Akash More", "Database Associate", "Wipro", "Nov 2026", 4], ["Rutuja Gaikwad", "Associate Software Engineer", "Zensar", "Nov 2026", 0],
  ["Saurabh Kale", "Backend Developer", "TCS", "Oct 2026", 1], ["Vaishnavi Bhosale", "Python Developer", "Infosys", "Oct 2026", 2],
  ["Kunal Chavan", "Web Developer", "Persistent", "Oct 2026", 3], ["Shruti Mane", "Test Automation Trainee", "Capgemini", "Oct 2026", 0],
  ["Nikhil Sawant", "Java Trainee", "Cognizant", "Oct 2026", 1], ["Sakshi Thorat", "MIS Analyst", "Wipro", "Oct 2026", 4],
  ["Pratik Gore", "Software Developer", "KPIT", "Sep 2026", 0], ["Mrunal Kadam", "Data Visualization Associate", "LTIMindtree", "Aug 2026", 2],
  ["Yash Salunkhe", "Mobile App Trainee", "Cybage", "Jul 2026", 3], ["Isha Phadke", "Java Developer", "Zensar", "Jun 2026", 1],
  ["Harshal Wagh", "Junior DBA", "Accenture", "May 2026", 4], ["Gauri Nikam", "Front-end Developer", "Tech Mahindra", "Apr 2026", 3],
  ["Aditya Kulat", "Programmer Analyst", "TCS", "Mar 2026", 0], ["Manasi Dange", "Python Developer", "Persistent", "Mar 2026", 2],
];
export const placed: Placed[] = rows.map(([name, role, company, month, track], id) => ({ id, name, role, company, month, track: tracks[track], sample: true }));
export const monthGroup = (month: string) => ((months as readonly string[]).includes(month) ? month : "Earlier");

export type PlacementRecord = { name: string; role: string; company: string; month: string; year: number; sample: boolean };
export const records: PlacementRecord[] = [2026, 2025, 2024].flatMap((year) =>
  rows.slice(0, year === 2026 ? 26 : 16).map(([name, role, company, month], i) => ({
    name, role, company, year, sample: true,
    month: year === 2026 ? month : `${["Dec", "Oct", "Aug", "Jun", "Apr", "Feb"][i % 6]} ${year}`,
  })),
);

export const heroRows = [
  ["Mock interview sessions", "Communication and technical rounds for each batch"],
  ["CV building guidance", "A resume that says what you built"],
  ["Job openings on email", "Openings matched to your track"],
  ["Selection drives", "Company rounds with trainer feedback after"],
];

export const road = [
  ["Complete 80% of syllabus & labs", "Finish core coursework, practical lab assignments and capstone code reviews."],
  ["Register with the Skylark placement cell", "Email your updated profile to skylarkcompeducation@gmail.com to start drive tracking."],
  ["Receive verified openings on email", "Get interview calls with job codes matched to your technical stack."],
  ["Attend company selection drives", "Appear for technical, coding and HR rounds, backed by trainer feedback."],
];

export const prep = [
  ["Communication mock sessions", "Introductions, group discussions and explaining your project."],
  ["Technical mock sessions", "Questions on your track, with code written in front of the interviewer."],
  ["Soft skills & interview prep", "What to focus on, how to answer and how to follow up."],
  ["CV building", "How to order your resume and which points to show."],
];

export const program = [
  ["Communication Mock Sessions", "Batch sessions that practise speaking and give you notes on what to improve."],
  ["Technical Mock Sessions", "Round after round of questions on your stack, so gaps show early."],
  ["Soft Skills & Interview Prep", "How to prepare, how to answer and how to handle a question you do not know."],
  ["CV Building", "Help writing a resume that matches the role and tells the truth."],
  ["Job Opportunities on Email", "Openings sent to your registered email, each with a job code."],
  ["Selection Drives", "Shortlisted students attend company rounds based on the company's criteria."],
];
export const programLast = ["Continued Career Support Even After Placement", "Already placed or holding an offer? You can still ask for openings and advice when you plan your next move."];

export const policy = [
  "Complete at least 80% of the syllabus and practicals",
  "Keep 80% attendance across lectures and mock rounds",
  "Attend the mock and company interviews you are scheduled for",
  "Reply to job emails promptly",
  "Meet each company's academic and technical criteria",
  "Assistance covers Pune and other Indian cities, subject to eligibility",
  "No job or salary is guaranteed. The employer decides",
  "Give true details on your resume and in interviews",
];

export const stories = [
  { title: "From dry runs to a full-stack Java offer", company: "Persistent", course: "full-stack-java-developer", photo: "/photos/pair.jpg", summary: "A fresher who froze in coding rounds practises on the board until the steps come first and the code follows.", points: ["Weekly mock rounds", "One complete web app to show", "Trainer notes after each try"] },
  { title: "A commerce graduate moves into analytics", company: "Capgemini", course: "python-bi-analytics", photo: "/photos/data.jpg", summary: "Spreadsheet habits become Python scripts and a Power BI dashboard that answers a real question.", points: ["Started with no code", "Three portfolio dashboards", "Practised explaining findings"] },
  { title: "C++ logic first, then React", company: "Infosys", course: "logic-building-cpp", photo: "/photos/team.jpg", summary: "A student builds problem-solving habits in C++ and carries them into front-end work.", points: ["Timed practice", "A React project with tests", "Group discussion practice"] },
].map((s) => ({ ...s, sample: true }));

export const team = [
  { title: "Placement Head", badge: "Name to be added", photo: "/photos/mentor.jpg", bio: "Leads the placement cell: speaks with employers, plans selection drives and decides what each batch practises next.", focus: ["Employer relations", "Drive planning", "Eligibility review", "Mock round design"] },
  { title: "Career Coordinator", badge: "Name to be added", photo: "/photos/group.jpg", bio: "Your day-to-day contact: registration, resumes, job emails and follow-up after each interview.", focus: ["Registration", "Resume feedback", "Job emails", "Interview follow-up"] },
];

export const support = [
  ["Simple Registration", "Email your profile once you are eligible."],
  ["Dedicated Placement Mentor", "One person who knows your track and progress."],
  ["Continuous Follow-Up", "We ask how each round went and what to fix."],
  ["Job Description Guidance", "Read the opening together before you apply."],
  ["Industry-Exposed Mentors", "Feedback from people who have worked on software."],
  ["End-to-End Drive Coordination", "From shortlist to result, you know the next step."],
];

export const philosophy = [
  ["Understand what engineering teams need", "Practise the skills teams actually ask freshers about."],
  ["Match skills to the right role", "Apply where your project work fits."],
  ["Build a sustainable IT career", "Join ready to write clean code and keep learning."],
];

export const reviews = [
  { name: "Aarav Deshmukh", text: "The mock rounds were harder than my real interview. I knew how to explain my Spring Boot project." },
  { name: "Snehal Kulkarni", text: "My resume went from a list of subjects to three dashboards I could talk about." },
  { name: "Rohan Patil", text: "I was asked to dry run a loop in the interview. We had done that every week." },
  { name: "Priya Sharma", text: "The coordinator read each job description with me so I did not apply blindly." },
  { name: "Omkar Joshi", text: "After my first rejection the trainer showed me which joins I had got wrong." },
  { name: "Ananya Deshpande", text: "Group discussion practice helped me speak up without cutting others off." },
].map((r) => ({ ...r, sample: true }));

export const faqs = [
  ["Who is eligible for placement assistance?", "Students who complete at least 80% of the syllabus and practicals, keep 80% attendance and meet the company's own criteria."],
  ["How do I register with the placement cell?", "Email your updated resume, course and batch to skylarkcompeducation@gmail.com, or ask at the Nigdi desk."],
  ["Are mock interviews part of the course?", "Yes. Communication and technical mock sessions run batch-wise, with feedback."],
  ["Do I need to finish the whole syllabus first?", "You can register after 80%. Finishing the rest still matters, because interviews can cover it."],
  ["I am a fresher with a gap year. Can I apply?", "Yes. Some companies set limits on gaps or marks, and we tell you before you apply. A recent project helps explain the gap."],
  ["What happens after I get placed?", "You can still contact us for openings and advice later in your career."],
  ["Is a job guaranteed?", "No. We prepare you and help you apply. The employer makes the decision."],
  ["How do job openings reach me?", "On your registered email, each with a job code. Reply with the code and your resume to apply."],
].map(([q, a]) => ({ q, a }));

export const commitments = [
  { title: "Career & Placement Support", text: "Resume, aptitude, mock interviews and help applying. We do not promise a job." },
  { title: "Verified Domain Internship", text: "A reviewed project and a certificate that describes what you built." },
  { title: "Direct MNC Hiring Network", text: "Openings and selection drives shared with eligible students." },
];
