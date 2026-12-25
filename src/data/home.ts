// Copy for the landing page.

export const stats = (years: number, partners: number, tracks: number) => [
  { value: years, suffix: "+", label: "Years Experience" },
  { value: 10000, suffix: "+", label: "Happy Students" },
  { value: partners, suffix: "+", label: "Hiring Partners" },
  { value: tracks, suffix: "", label: "IT Courses" },
];

export const why = [
  {
    question: "Why should you join Skylark?",
    points: [
      { title: "Strong fundamentals and DSA first", text: "You build logic and problem solving from scratch before any framework you could not explain in an interview." },
      { title: "Hands-on coding every day", text: "You practise in our Nigdi lab with 1-on-1 debugging, not by watching slides." },
      { title: "A complete, honest syllabus", text: "Every module committed at admission is taught, including the hard topics." },
      { title: "Interview and communication prep", text: "Free soft skills, technical dry runs and mock interviews sit alongside coding." },
    ],
  },
  {
    question: "How is Skylark different from other institutes?",
    points: [
      { title: "Focused batches, not 100-student halls", text: "Your trainer knows your code, your weak points and your progress." },
      { title: "Industry-exposed trainers since 2008", text: "You learn from people who have written real software, not from notes read aloud." },
      { title: "Your own projects, no copy-paste templates", text: "You design, debug and defend your capstone yourself." },
      { title: "Transparent placement support", text: "Interview calls, resume reviews and honest feedback on readiness. No 100% guarantee claims." },
    ],
  },
];

/** Names are sample placeholders, not real students. Replace with real, permitted reviews and set sample to false. */
export const roadmap = [
  { title: "Logic & C++", text: "Flowcharts, loops and arrays, traced by hand. You leave able to turn a question into working steps." },
  { title: "Core Tech Stack", text: "Java, Python, web, data or Android, taught by building. You leave with code you can explain." },
  { title: "MySQL & Projects", text: "Tables, joins and indexes wired into your project. You leave with an app that keeps its data." },
  { title: "Communication & Mock GDs", text: "Group discussions, introductions and project talks. You leave able to speak for your work." },
  { title: "Domain Internship", text: "A guided project with reviews, in your chosen domain. You leave with a certificate and a record." },
  { title: "MNC Placement", text: "Resume, aptitude and interview rounds with feedback. You apply prepared, with our support." },
];

export const credentials = [
  { title: "Course Completion Certificate", line: "has completed the course", text: "Issued when you finish the modules and lab work." },
  { title: "Project Completion Certificate", line: "has completed a project", text: "Issued after your project is reviewed and demonstrated." },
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
    title: "Starting a data analytics career",
    photo: "/photos/data.jpg",
    summary: "What to learn first, and what carries over.",
    body: ["Begin with Excel and SQL: filtering, joins and grouping carry into every analytics job.", "Then Power BI. It sits close to Excel and uses DAX for calculations.", "Build two dashboards on realistic data and practise explaining what changed and what to do about it."],
  },
];

export const commitments = [
  { title: "Career and placement support", text: "Resume, aptitude, mock interviews and help applying. We do not promise a job." },
  { title: "Verified domain internship", text: "A reviewed project and a certificate that describes what you built." },
  { title: "Built-in communication training", text: "Speaking practice and group discussions inside every course." },
];

/** Marks in the icon cloud (public/tech/). */
export const techTools = [
  ["c", "C"], ["cpp", "C++"], ["java", "Java"], ["python", "Python"], ["javascript", "JavaScript"], ["typescript", "TypeScript"],
  ["spring", "Spring"], ["springboot", "Spring Boot"], ["hibernate", "Hibernate"], ["postman", "Postman"], ["django", "Django"], ["flask", "Flask"],
  ["html5", "HTML5"], ["css3", "CSS3"], ["react", "React"], ["nextjs", "Next.js"], ["nodejs", "Node.js"], ["tailwind", "Tailwind CSS"],
  ["numpy", "NumPy"], ["pandas", "pandas"], ["scikitlearn", "scikit-learn"], ["tensorflow", "TensorFlow"], ["pytorch", "PyTorch"], ["jupyter", "Jupyter"],
  ["powerbi", "Power BI"], ["tableau", "Tableau"], ["mysql", "MySQL"], ["postgresql", "PostgreSQL"], ["mongodb", "MongoDB"],
  ["android", "Android"], ["kotlin", "Kotlin"], ["firebase", "Firebase"], ["arduino", "Arduino"], ["raspberrypi", "Raspberry Pi"],
  ["git", "Git"], ["github", "GitHub"], ["docker", "Docker"], ["linux", "Linux"], ["vscode", "VS Code"], ["maven", "Maven"],
].map(([id, name]) => ({ id, name }));
