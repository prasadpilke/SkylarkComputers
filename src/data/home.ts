// Copy for the landing page.

export const stats = (years: number, partners: number, tracks: number) => [
  { value: years, suffix: "+", label: "Years Experience" },
  { value: 10000, suffix: "+", label: "Happy Students" },
  { value: partners, suffix: "+", label: "Hiring Partners" },
  { value: tracks, suffix: "+", label: "Job-Oriented Tracks" },
];

export const companyLogos = [
  { name: "TCS", src: "/logos/tcs.svg" },
  { name: "Infosys", src: "/logos/infosys.svg" },
  { name: "Capgemini", src: "/logos/capgemini.svg" },
  { name: "Persistent", src: "/logos/persistent.svg" },
  { name: "Cognizant", src: "/logos/cognizant.svg" },
  { name: "Wipro", src: "/logos/wipro.svg" },
  { name: "Accenture", src: "/logos/accenture.svg" },
];

export const why = [
  { title: "Industry-exposed trainers", text: "Your trainer has worked on real software and explains why a fix works." },
  { title: "Daily practical coding labs", text: "You type, run and break code in every session." },
  { title: "Placement assistance", text: "Resume reviews, aptitude practice and help applying to openings." },
  { title: "1-on-1 mock interviews", text: "Practise answering out loud, then get honest notes." },
  { title: "Verified internship certificate", text: "Finish a domain internship project and have it checked." },
  { title: "Free communication coaching", text: "Group discussions and speaking practice in every course." },
  { title: "Weekday and weekend batches", text: "Pick timings that fit college or a job." },
  { title: "Classroom and hybrid", text: "Sit in Nigdi, or join the live session from home." },
];

/** Names are sample placeholders, not real students. Replace with real, permitted reviews and set sample to false. */
export const studentReviews = [
  { name: "Aarav Deshmukh", course: "OOPs & Enterprise Java", text: "Dry runs on the board made inheritance and interfaces make sense to me. The Spring Boot project gave me something real to talk about." },
  { name: "Snehal Kulkarni", course: "Python & BI Analytics Suite", text: "I had never coded before. We started with small Python scripts and ended with a Power BI dashboard I built myself." },
  { name: "Rohan Patil", course: "Logic Building with C++", text: "Pattern problems felt silly at first. After a month I could trace a nested loop without running it." },
  { name: "Priya Sharma", course: "Full-Stack Web Development", text: "The trainer sat with me until my React form worked. The mock interview after that showed me where I was weak." },
  { name: "Omkar Joshi", course: "Database Mastery with MySQL CLI", text: "Typing every query in the terminal was slow at first. Now joins and indexes are easy to explain." },
  { name: "Neha Verma", course: "Frontend Engineering with Angular", text: "Components, services and routing were taught one at a time, with a small task after each." },
  { name: "Siddharth Pawar", course: "Android App Development", text: "I put my first app on my own phone in the third week. That kept me going." },
  { name: "Ananya Deshpande", course: "Python & BI Analytics Suite", text: "The communication sessions helped as much as the code. I can now explain my project without freezing." },
].map((r) => ({ ...r, sample: true }));

export const roadmap = [
  { title: "Logic & C++", text: "Flowcharts, loops and arrays, traced by hand. You leave able to turn a question into working steps." },
  { title: "Core Tech Stack", text: "Java, Python, web, Angular or Android, taught by building. You leave with code you can explain." },
  { title: "MySQL & Projects", text: "Tables, joins and indexes wired into your project. You leave with an app that keeps its data." },
  { title: "Communication & Mock GDs", text: "Group discussions, introductions and project talks. You leave able to speak for your work." },
  { title: "Domain Internship", text: "A guided project with reviews, in your chosen domain. You leave with a certificate and a record." },
  { title: "MNC Placement", text: "Resume, aptitude and interview rounds with feedback. You apply prepared, with our support." },
];

export const credentials = [
  { title: "Course Completion Certificate", line: "has completed the course", text: "Issued when you finish the modules and lab work." },
  { title: "Domain Internship Certificate", line: "has completed a domain internship", text: "Issued after your internship project is reviewed." },
  { title: "Project Evaluation Record", line: "project evaluation", text: "Marks and notes on code, demo and explanation." },
];

export const guides = [
  {
    title: "Java & Spring Boot interview checklist for freshers",
    photo: "/photos/java.jpg",
    summary: "What to be able to explain before you walk in.",
    body: ["Core Java: the four OOP ideas with your own examples, String versus StringBuilder, how HashMap finds a key, checked and unchecked exceptions.", "Spring Boot: what dependency injection solves, what @RestController and @Service are for, how application properties are read, how a request reaches your method.", "Project: draw your tables, show one API call from browser to database, and name one bug you fixed."],
  },
  {
    title: "Mastering C++ logic building step by step",
    photo: "/photos/cpp.jpg",
    summary: "A practice order that stops you memorising answers.",
    body: ["Write the steps in plain words first. If you cannot, the problem is not clear yet.", "Make a dry-run table with one column per variable and fill it by hand for a small input.", "Practise in this order: conditions, single loops, nested patterns, arrays, strings, recursion. Redo a solved problem two days later without looking."],
  },
  {
    title: "Essential MySQL CLI queries every developer uses",
    photo: "/photos/mysql.jpg",
    summary: "The commands you will type most weeks.",
    body: ["Look around: SHOW DATABASES; USE shop; SHOW TABLES; DESCRIBE orders;", "Read data: SELECT with WHERE, ORDER BY and LIMIT. Then JOIN two tables and GROUP BY with HAVING.", "Check speed with EXPLAIN. Before any UPDATE or DELETE, run the same WHERE as a SELECT."],
  },
  {
    title: "Power BI vs Tableau: starting your analytics career",
    photo: "/photos/data.jpg",
    summary: "Which to learn first, and what carries over.",
    body: ["Power BI sits close to Excel and uses DAX for calculations. Tableau is strong at exploring data visually.", "Both need the same base: clean tables, correct relationships and a clear question.", "Learn one well, build two dashboards on real-looking data, then try the other. Job posts in your target city tell you which to start with."],
  },
];

export const commitments = [
  { title: "Career and placement support", text: "Resume, aptitude, mock interviews and help applying. We do not promise a job." },
  { title: "Verified domain internship", text: "A reviewed project and a certificate that describes what you built." },
  { title: "Built-in communication training", text: "Speaking practice and group discussions inside every course." },
];

/** Tools in the icon cloud and the course that covers each. */
export const techTools: { id: string; name: string; course: string }[] = [
  ["cpp", "C++", "logic-building-cpp"], ["java", "Java", "oops-enterprise-java"], ["spring", "Spring", "oops-enterprise-java"],
  ["springboot", "Spring Boot", "oops-enterprise-java"], ["python", "Python", "python-bi-analytics"], ["powerbi", "Power BI", "python-bi-analytics"],
  ["tableau", "Tableau", "python-bi-analytics"], ["html5", "HTML5", "full-stack-web-development"], ["css3", "CSS3", "full-stack-web-development"],
  ["javascript", "JavaScript", "full-stack-web-development"], ["typescript", "TypeScript", "frontend-angular"], ["react", "React", "full-stack-web-development"],
  ["angular", "Angular", "frontend-angular"], ["android", "Android", "android-app-development"], ["mysql", "MySQL", "mysql-database-mastery"],
  ["git", "Git", "full-stack-web-development"], ["github", "GitHub", "full-stack-web-development"], ["vscode", "VS Code", "full-stack-web-development"],
  ["intellij", "IntelliJ IDEA", "oops-enterprise-java"], ["postman", "Postman", "oops-enterprise-java"], ["linux", "Linux", "mysql-database-mastery"],
  ["nodejs", "Node.js", "full-stack-web-development"], ["tailwind", "Tailwind CSS", "full-stack-web-development"], ["maven", "Maven", "oops-enterprise-java"],
].map(([id, name, course]) => ({ id, name, course }));
