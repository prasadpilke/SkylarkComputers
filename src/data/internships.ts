// The capstone summaries are SAMPLES that show the kind of project built. They are not real students.
export const tracks = [
  { id: "cpp", tab: "C++ & Core Logic", slug: "logic-building-cpp", brief: "A console library system that tracks books, members and fines and keeps its data between runs.", stack: "C++, STL, GCC, GDB", weeks: ["Flowcharts and record format", "Issue and return logic", "File storage and fine rules", "Test cases and demo"], git: "One branch per feature, a pull request with a dry-run note, then merge after review." },
  { id: "java", tab: "Java & Spring Boot", slug: "full-stack-java-developer", brief: "A leave approval service with login, roles and an audit trail.", stack: "Java, Spring Boot, JPA, MySQL, Postman", weeks: ["Schema and endpoint list", "Core endpoints with validation", "Security, roles and tests", "Deployment and walk-through"], git: "Small commits, pull requests reviewed by a trainer, fixes pushed to the same branch." },
  { id: "python", tab: "Python & BI Analytics", slug: "python-bi-analytics", brief: "A sales review for a small retailer: clean the exports, model them and report three findings.", stack: "Python, pandas, Power BI, Tableau", weeks: ["Data profiling and questions", "Cleaning scripts", "Data model and measures", "Dashboard and findings talk"], git: "Scripts and notes versioned in Git; each cleaning step reviewed before the dashboard uses it." },
  { id: "web", tab: "Full-Stack Web", slug: "full-stack-web-development", brief: "A society maintenance portal with flat-wise dues, receipts and notices.", stack: "HTML, CSS, JavaScript, React, Node.js", weeks: ["Screens and component plan", "Dues and receipt views", "API connection and error states", "Phone testing and deployment"], git: "Feature branches, preview deployments and a review comment thread on every pull request." },
  { id: "apps", tab: "Angular & Android", slug: "frontend-angular", brief: "A service request tracker: an Angular office screen and an Android field view on the same data.", stack: "Angular, TypeScript, Android, REST", weeks: ["Shared data contract", "Forms and lists", "Offline and error handling", "Signed APK and build demo"], git: "One repository per app, issues for each task, review before merge." },
  { id: "db", tab: "MySQL Database", slug: "mysql-database-mastery", brief: "An institute database for batches, fees and attendance, tuned and recoverable.", stack: "MySQL, mysql CLI, mysqldump", weeks: ["ER diagram and constraints", "Data load and reports", "Indexing with EXPLAIN", "Backup, restore and viva"], git: "Schema and query scripts kept in Git with a migration order." },
];

export const sprints = [
  { name: "Architecture & Schema", deliver: "Requirement note, table design and task board", check: "Mentor agrees the scope" },
  { name: "Core Module Coding", deliver: "One feature running end to end", check: "Code review" },
  { name: "API, Testing & Dry Runs", deliver: "Remaining features, test cases and traced edge cases", check: "Peer testing with a bug list" },
  { name: "Deployment, Demo & Sign-Off", deliver: "A running build and a short report", check: "Live demo and viva" },
];

export const rubric = [
  ["Code Quality & Logic", "35%", "Readable names, correct logic, handled edge cases"],
  ["Database & Architecture", "25%", "Sensible tables, keys and separation of layers"],
  ["Git Discipline & Debugging", "20%", "Regular commits, honest messages, faults traced not guessed"],
  ["Live Presentation & Technical Viva", "20%", "Explains why, answers follow-up questions without notes"],
];

export const certificateChecks = [
  ["Certificate ID", "Quote it to the institute to confirm the certificate is genuine."],
  ["Project title", "What was built, in one line."],
  ["Stack details", "Languages, frameworks and database used."],
  ["Duration", "Start and end dates of the sprints."],
  ["Mentor grade", "The result of the four-part evaluation."],
];

export const capstones = [
  { title: "Clinic slot booking", stack: "Spring Boot · MySQL · Postman", text: "Patients book, move and cancel slots. A unique rule stops double booking.", outcome: "Demonstrated a clash test live and explained the transaction.", photo: "/photos/pair.jpg", alt: "Two people going through code on a laptop" },
  { title: "Retail stock dashboard", stack: "Python · pandas · Power BI", text: "Messy shop exports cleaned by script and shown as stock and season views.", outcome: "Presented three findings with the numbers behind them.", photo: "/photos/data.jpg", alt: "Analytics dashboard with charts on a laptop" },
  { title: "Society dues portal", stack: "React · Node.js · REST", text: "Flat-wise dues, receipts and notices that work on a small phone.", outcome: "Deployed with a shareable link for the resume.", photo: "/photos/web.jpg", alt: "Laptop and monitor set up for web development" },
  { title: "Field visit app", stack: "Android · Room · Retrofit", text: "Visits recorded offline and synced when the network returns.", outcome: "Installed a signed build on a real phone for the viva.", photo: "/photos/android.jpg", alt: "Android phone showing app icons" },
];

export const internshipFaqs = [
  { q: "Is the internship a separate course?", a: "No. It is part of every course." },
  { q: "Can I get a letter for college credit?", a: "Bring your college format before you start. We confirm what we can sign for, and your college decides whether to give credit." },
  { q: "Is attendance compulsory?", a: "Yes. Sprint reviews happen in class, and placement eligibility needs 80% attendance." },
  { q: "Who chooses the project?", a: "You pick from the briefs for your domain, or propose one for the mentor to approve." },
  { q: "When is the certificate issued?", a: "After the final demo and viva, once the project meets the brief." },
  { q: "What happens after the internship?", a: "Eligible students move into mock interviews and receive openings by email. No job is guaranteed." },
];
