import { courseDetails } from "./courseDetails.ts";
import { coursePhoto } from "./media.ts";

export const domains = [
  { id: "programming", name: "Programming & Core Logic" },
  { id: "software", name: "Software & Enterprise Development" },
  { id: "data", name: "Data Analytics & BI with Python" },
  { id: "web", name: "Web & Frontend Engineering" },
  { id: "mobile", name: "Mobile App Development" },
  { id: "database", name: "Database Engineering" },
] as const;

export type DomainId = (typeof domains)[number]["id"];

export type Course = {
  slug: string;
  title: string;
  covers: string;
  domain: DomainId;
  shortSummary: string;
  longOverview: string;
  duration: string;
  mode: string;
  batchSchedule: { batch: string; days: string; time: string }[];
  thumbnail: { src: string; alt: string };
  /** File names in public/tech/ used as the course element badge. */
  elementIcon: string[];
  highlights: string[];
  beforeAfterOutcomes: { before: string; after: string }[];
  syllabusModules: { title: string; topics: string[] }[];
  capstoneProjects: { title: string; problem: string; features: string; deliverable: string }[];
  toolsAndIDEs: string[];
  targetJobRoles: string[];
  prerequisites: string[];
  faqs: { q: string; a: string }[];
};

type Base = {
  slug: string; title: string; covers: string; domain: DomainId; summary: string; icons: string[];
  before: string[]; after: string[]; modules: { title: string; topics: string[] }[];
  capstones: { title: string; brief: string }[]; tools: string[]; roles: string[];
};

export const courseIncludes = "Communication skills training and a domain internship with certificate are part of every course.";

const m = (title: string, topics: string) => ({ title, topics: topics.split("; ") });
const p = (title: string, brief: string) => ({ title, brief });

// Modules, capstones, tools and roles are curriculum drafts for owner review (see CONTENT_TODO.md).
const base: Base[] = [
  {
    slug: "logic-building-cpp",
    icons: ["cpp"],
    title: "Logic Building with C++",
    covers: "Programming fundamentals and problem solving",
    domain: "programming",
    summary: "Break a problem into steps on paper, then write it in C++ and trace why it works.",
    before: ["Copy a loop program and get stuck when the question changes", "Guess why the output is wrong", "Skip written coding rounds"],
    after: ["Dry run your own loop before you run it", "Find the faulty line with a debugger", "Solve array and string questions against a timer"],
    modules: [
      m("Thinking in steps", "Flowcharts; Pseudocode; Input and output; Data types"),
      m("Decisions and loops", "if and switch; Nested loops; Pattern problems; Dry-run tables"),
      m("Functions and arrays", "Parameters; Recursion; Searching; Sorting by hand"),
      m("Strings and pointers", "Character arrays; Pointers; Dynamic memory; Common crashes"),
      m("Classes and the STL", "Objects; vector and map; Time complexity; Timed practice"),
    ],
    capstones: [
      p("Library issue register", "You will track books, members and late fines, saved to files."),
      p("Railway seat reservation", "You will build a seat map with a waiting list and cancellation rules."),
      p("Canteen billing counter", "You will total bills and print a day-end sales report."),
    ],
    tools: ["GCC", "GDB", "VS Code", "Code::Blocks"],
    roles: ["Programmer Trainee", "Graduate Engineer Trainee", "QA Trainee"],
  },
  {
    slug: "oops-enterprise-java",
    icons: ["springboot"],
    title: "OOPs & Enterprise Java",
    covers: "Core Java, OOPs, Spring and Spring Boot",
    domain: "software",
    summary: "Object design in Core Java first, then a login system and REST services in Spring Boot.",
    before: ["Know the syntax but not why interfaces exist", "Have never run a web service", "Cannot explain the collections in your own project"],
    after: ["Design classes and defend your choices", "Write a login system in Spring Boot", "Answer collections and exception questions with examples"],
    modules: [
      m("Core Java", "JVM and memory; Operators; Control flow; Arrays"),
      m("Object design", "Encapsulation; Inheritance; Polymorphism; Interfaces"),
      m("Collections and errors", "List, Set and Map; Generics; Exceptions; Streams"),
      m("JDBC and threads", "Prepared statements; Transactions; Threads; Executors"),
      m("Spring", "Dependency injection; Bean lifecycle; MVC; Data access"),
      m("Spring Boot", "REST controllers; JPA; Validation; Security; Deployment"),
    ],
    capstones: [
      p("Hostel management API", "You will handle room allotment, fee dues and complaint tickets."),
      p("Clinic appointment service", "You will make sure one doctor slot cannot be booked twice."),
      p("Employee leave portal", "You will add login, roles and an approval trail."),
    ],
    tools: ["JDK", "IntelliJ IDEA", "Maven", "Postman", "Git"],
    roles: ["Java Developer", "Backend Developer Trainee", "Application Support Engineer"],
  },
  {
    slug: "python-bi-analytics",
    icons: ["python", "powerbi"],
    title: "Python & BI Analytics Suite",
    covers: "Python, Power BI and Tableau",
    domain: "data",
    summary: "Clean a messy sheet with Python, then build a Power BI dashboard that answers a real question.",
    before: ["Build the same Excel report by hand", "Freeze up with a very large file", "Pick charts by looks"],
    after: ["Automate cleaning with pandas", "Write DAX measures on a data model", "Explain every number on your dashboard"],
    modules: [
      m("Python basics", "Types; Functions; Files; Error handling"),
      m("NumPy and pandas", "Cleaning; Joins; Group by; Dates"),
      m("Statistics", "Averages and spread; Sampling; Correlation; Common traps"),
      m("Power BI", "Power Query; Data model; DAX; Publishing"),
      m("Tableau", "Calculated fields; Level of detail; Maps; Stories"),
    ],
    capstones: [
      p("Kirana sales review", "You will find slow stock and seasonal demand across shops."),
      p("Bus route load study", "You will show crowded routes and hours from trip records."),
      p("Placement drive tracker", "You will build drill-through reports by branch and year."),
    ],
    tools: ["Python", "Jupyter", "Power BI Desktop", "Tableau Public", "Excel"],
    roles: ["Data Analyst", "BI Developer", "MIS Executive"],
  },
  {
    slug: "full-stack-web-development",
    icons: ["react", "html5"],
    title: "Full-Stack Web Development",
    covers: "HTML5, CSS3, JavaScript and React",
    domain: "web",
    summary: "Build pages that work on a small phone, then React apps you can send as a link.",
    before: ["Watch tutorials with nothing live", "See layouts break on phones", "Find API calls confusing"],
    after: ["Turn a design into a responsive page", "Write React components with sensible state", "Put live links on your resume"],
    modules: [
      m("HTML5", "Semantic tags; Forms; Keyboard access; Media"),
      m("CSS3", "Box model; Flexbox; Grid; Responsive rules"),
      m("JavaScript", "Scope; Arrays and objects; DOM; Async and fetch"),
      m("React", "Components; Hooks; Routing; Forms"),
      m("APIs and hosting", "REST calls; Auth basics; Git; Netlify deployment"),
    ],
    capstones: [
      p("Tiffin ordering site", "You will build a weekly menu, a cart and order status."),
      p("Society maintenance portal", "You will show flat-wise dues, receipts and notices."),
      p("Event ticket booking", "You will build seat choice and a mobile checkout."),
    ],
    tools: ["VS Code", "Chrome DevTools", "Git", "GitHub", "Figma"],
    roles: ["Front-End Developer", "Web Developer", "UI Developer"],
  },
  {
    slug: "frontend-angular",
    icons: ["angular"],
    title: "Frontend Engineering with Angular",
    covers: "Angular and TypeScript",
    domain: "web",
    summary: "TypeScript and Angular for large screens of forms and tables, the kind service teams maintain.",
    before: ["Write plain JavaScript only", "Have not used types", "Wonder how big front ends stay organised"],
    after: ["Split an app into components and services", "Build validated reactive forms", "Read and fix an existing Angular codebase"],
    modules: [
      m("TypeScript", "Types; Interfaces; Generics; Compiler settings"),
      m("Components", "Bindings; Inputs and outputs; Signals; Pipes"),
      m("Services and routing", "Dependency injection; HttpClient; Guards; Lazy loading"),
      m("Forms and RxJS", "Reactive forms; Observables; Operators; Error states"),
      m("Testing and build", "Unit tests; Environments; Production build"),
    ],
    capstones: [
      p("Insurance claim desk", "You will build multi-step claim entry with status tracking."),
      p("Warehouse stock console", "You will build searchable tables with role-based screens."),
      p("Batch scheduler", "You will build a calendar of batches, trainers and labs."),
    ],
    tools: ["Angular CLI", "Node.js", "VS Code", "Git", "Postman"],
    roles: ["Angular Developer", "UI Engineer", "Associate Software Engineer"],
  },
  {
    slug: "android-app-development",
    icons: ["android"],
    title: "Android App Development",
    covers: "Native Android",
    domain: "mobile",
    summary: "Native screens that keep working offline, tested on a real phone, packaged as an APK.",
    before: ["Only build apps along with a video", "See the app crash on rotation", "Never test on a real phone"],
    after: ["Handle the activity lifecycle", "Sync local data with a server", "Carry your own APK to the interview"],
    modules: [
      m("Android Studio and UI", "Project structure; Layouts; Resources; Material components"),
      m("Activities", "Lifecycle; Intents; Fragments; Back stack"),
      m("Lists and storage", "RecyclerView; Room; Preferences"),
      m("Networking", "Retrofit; JSON; Background work; Errors"),
      m("Release", "Permissions; Crash logs; Signing; Store checklist"),
    ],
    capstones: [
      p("Attendance marker", "You will take roll offline and sync when the network returns."),
      p("Bus timing app", "You will search stops and save frequent routes."),
      p("Expense splitter", "You will share bills between hostel roommates."),
    ],
    tools: ["Android Studio", "Gradle", "Firebase", "Postman", "Git"],
    roles: ["Android Developer", "Mobile App Trainee", "Mobile QA Tester"],
  },
  {
    slug: "mysql-database-mastery",
    icons: ["mysql"],
    title: "Database Mastery with MySQL CLI",
    covers: "SQL, schema design and the MySQL command line",
    domain: "database",
    summary: "Type every query at the command line until joins, indexes and backups feel ordinary.",
    before: ["Depend on a graphical tool", "Get duplicate rows from joins", "Have never restored a backup"],
    after: ["Design tables from a written requirement", "Read EXPLAIN and add the right index", "Dump and restore from the terminal"],
    modules: [
      m("Command line and schema", "Connecting; Data types; Keys; Constraints"),
      m("Queries", "Filtering; Joins; Grouping; Subqueries"),
      m("Design", "ER diagrams; Normal forms; Views"),
      m("Stored programs", "Procedures; Functions; Triggers; Transactions"),
      m("Speed and safety", "Indexes; EXPLAIN; Users and grants; Backup and restore"),
    ],
    capstones: [
      p("Passbook schema", "You will move money between accounts without losing a rupee."),
      p("Hospital records", "You will keep an audit trail with triggers."),
      p("Exam result store", "You will tune rank reports with indexes."),
    ],
    tools: ["MySQL Server", "mysql CLI", "mysqldump", "MySQL Workbench"],
    roles: ["SQL Developer", "Database Support Associate", "Junior DBA"],
  },
  {
    slug: "core-java-fundamentals",
    title: "OOPs & Core Java Fundamentals",
    covers: "Core Java and object-oriented basics",
    domain: "programming",
    icons: ["java"],
    summary: "Start Java from the beginning and learn objects by building small programs you can explain.",
    before: ["Write everything inside main", "Mix up class and object", "Fear exceptions"],
    after: ["Split a program into classes", "Explain inheritance with your own example", "Read a stack trace and fix the cause"],
    modules: [
      m("Java basics", "JDK setup; Types and operators; Loops; Arrays"),
      m("Classes and objects", "Constructors; Encapsulation; static; Packages"),
      m("Inheritance and interfaces", "Overriding; Polymorphism; Abstract classes"),
      m("Collections and errors", "List, Set and Map; Exceptions; File handling"),
    ],
    capstones: [
      p("Bank account simulator", "You will model accounts, transfers and failures."),
      p("Student result processor", "You will read marks from a file and rank them."),
      p("Inventory console app", "You will keep stock using collections."),
    ],
    tools: ["JDK", "IntelliJ IDEA", "Git"],
    roles: ["Java Trainee", "Junior Developer", "Technical Support Engineer"],
  },
  {
    slug: "data-structures-algorithms",
    title: "Data Structures & Algorithms with C++ / Java",
    covers: "Data structures, algorithms and coding rounds",
    domain: "programming",
    icons: ["dsa"],
    summary: "Learn how data is arranged and searched, then practise coding-round questions against a timer.",
    before: ["Reach for two nested loops every time", "Guess which structure to use", "Run out of time in coding tests"],
    after: ["Pick a structure and say why", "Estimate time and space cost", "Finish timed questions with clean code"],
    modules: [
      m("Complexity and arrays", "Big O; Prefix sums; Two pointers; Sorting"),
      m("Linear structures", "Linked lists; Stacks; Queues; Hashing"),
      m("Trees and graphs", "Binary search trees; Heaps; BFS and DFS"),
      m("Problem patterns", "Recursion; Greedy; Dynamic programming; Mock rounds"),
    ],
    capstones: [
      p("Route finder", "You will find the shortest path on a small city map."),
      p("Autocomplete", "You will suggest words with a trie."),
      p("Task scheduler", "You will order jobs with a priority queue."),
    ],
    tools: ["GCC", "JDK", "VS Code", "Git"],
    roles: ["Software Developer Trainee", "Programmer Analyst"],
  },
  {
    slug: "full-stack-java-developer",
    title: "Full-Stack Java Developer Program",
    covers: "Java, Spring Boot, React and MySQL together",
    domain: "software",
    icons: ["java", "react"],
    summary: "Build one product from database to screen with Java, Spring Boot, React and MySQL.",
    before: ["Know one language but no complete app", "Cannot connect a page to a server", "Have nothing to demonstrate"],
    after: ["Ship a working web app", "Explain a request from button to table", "Show code with a commit history"],
    modules: [
      m("Java core", "OOPs; Collections; Exceptions; JDBC"),
      m("Database", "Schema design; Joins; Indexes"),
      m("Spring Boot", "REST APIs; JPA; Validation; Security basics"),
      m("React front end", "Components; State; Forms; API calls"),
      m("Delivery", "Git workflow; Testing; Deployment"),
    ],
    capstones: [
      p("Course enrolment portal", "You will handle sign-up, seats and fees records."),
      p("Online food ordering", "You will build cart, order and status screens."),
      p("Service desk", "You will track tickets with roles."),
    ],
    tools: ["IntelliJ IDEA", "VS Code", "MySQL", "Postman", "Git"],
    roles: ["Full Stack Developer", "Java Developer", "Associate Software Engineer"],
  },
  {
    slug: "spring-boot-backend-api",
    title: "Backend API Engineering with Spring Boot",
    covers: "REST API design and Spring Boot services",
    domain: "software",
    icons: ["api"],
    summary: "Design, secure and test the services that apps and websites depend on.",
    before: ["Return raw database rows", "Test only by clicking", "Ignore error handling"],
    after: ["Design clear endpoints", "Write automated tests", "Return useful errors and logs"],
    modules: [
      m("HTTP and REST", "Methods; Status codes; Resource design"),
      m("Spring Boot", "Dependency injection; Controllers; Services; Configuration"),
      m("Data", "JPA; Transactions; Pagination"),
      m("Quality", "Validation; Authentication; Tests; Logging"),
    ],
    capstones: [
      p("Library API", "You will expose books, loans and fines."),
      p("Payment record service", "You will make requests safe to retry."),
      p("Notification service", "You will queue and send messages."),
    ],
    tools: ["IntelliJ IDEA", "Maven", "MySQL", "Postman"],
    roles: ["Backend Developer", "API Developer", "Java Developer"],
  },
  {
    slug: "python-automation",
    title: "Python Programming & Automation",
    covers: "Python fundamentals and scripting",
    domain: "data",
    icons: ["python"],
    summary: "Learn Python by automating the boring jobs: files, sheets, reports and web data.",
    before: ["Repeat the same spreadsheet steps", "Copy scripts you cannot change", "Build the daily report by hand"],
    after: ["Write your own scripts", "Read and clean files", "Schedule a daily report"],
    modules: [
      m("Python basics", "Types; Loops; Functions; Lists and dictionaries"),
      m("Files and data", "CSV; Excel; JSON; Error handling"),
      m("Automation", "Folders; Email drafts; Web requests"),
      m("Structure", "Modules; Classes; Virtual environments"),
    ],
    capstones: [
      p("Report builder", "You will merge sheets into one summary."),
      p("File organiser", "You will sort and rename documents safely."),
      p("Price tracker", "You will collect public data and chart it."),
    ],
    tools: ["Python", "VS Code", "pandas", "openpyxl", "Git"],
    roles: ["Python Developer Trainee", "Automation Associate", "MIS Executive"],
  },
  {
    slug: "power-bi-tableau",
    title: "Power BI & Tableau Visualization",
    covers: "Dashboards and data storytelling",
    domain: "data",
    icons: ["powerbi", "tableau"],
    summary: "Turn raw tables into dashboards that answer a business question clearly.",
    before: ["Make charts that hide the point", "Join tables by guesswork"],
    after: ["Model tables correctly", "Write basic DAX measures", "Present findings in plain words"],
    modules: [
      m("Data preparation", "Power Query; Cleaning; Relationships"),
      m("Power BI", "Measures; DAX basics; Filters; Publishing"),
      m("Tableau", "Worksheets; Calculated fields; Dashboards"),
      m("Storytelling", "Chart choice; Layout; Presenting"),
    ],
    capstones: [
      p("Sales dashboard", "You will compare regions and months."),
      p("Attendance insights", "You will find patterns in class data."),
      p("Stock health report", "You will flag items to reorder."),
    ],
    tools: ["Power BI", "Tableau", "Excel"],
    roles: ["BI Analyst Trainee", "Data Visualization Associate", "MIS Analyst"],
  },
  {
    slug: "javascript-react",
    title: "Modern JavaScript & React.js",
    covers: "JavaScript in depth and React",
    domain: "web",
    icons: ["javascript", "react"],
    summary: "Understand JavaScript properly, then build fast interfaces with React.",
    before: ["Copy snippets and hope", "Lose track of state", "Struggle with async code"],
    after: ["Explain closures and promises", "Build reusable components", "Fetch and show data safely"],
    modules: [
      m("JavaScript core", "Scope; Closures; Arrays and objects; DOM"),
      m("Async JavaScript", "Promises; async and await; Fetch"),
      m("React", "Components; Props; State; Effects"),
      m("App structure", "Routing; Forms; Context; Testing"),
    ],
    capstones: [
      p("Habit tracker", "You will save progress in the browser."),
      p("Movie search", "You will call a public API with loading states."),
      p("Kanban board", "You will move cards between columns."),
    ],
    tools: ["VS Code", "Node.js", "Vite", "Git"],
    roles: ["React Developer", "Front-end Developer", "Web Developer Trainee"],
  },
  {
    slug: "android-firebase-rest",
    title: "Android with Firebase & REST APIs",
    covers: "Connected Android apps",
    domain: "mobile",
    icons: ["android", "firebase"],
    summary: "Build Android apps that sign users in, store data online and talk to APIs.",
    before: ["Keep data only on one phone", "Freeze the screen during requests"],
    after: ["Add sign-in", "Sync data", "Handle slow and offline networks"],
    modules: [
      m("Android refresher", "Activities; Layouts; Lists"),
      m("REST", "Retrofit; JSON; Background work"),
      m("Firebase", "Authentication; Firestore; Storage; Notifications"),
      m("Release", "Security rules; Crash reports; Signing"),
    ],
    capstones: [
      p("Class notice app", "You will push notices to a batch."),
      p("Local shop catalogue", "You will list items with photos."),
      p("Field visit logger", "You will record offline and sync later."),
    ],
    tools: ["Android Studio", "Firebase", "Postman", "Git"],
    roles: ["Android Developer", "Mobile App Trainee"],
  },
  {
    slug: "sql-optimization-schema",
    title: "SQL Query Optimization & Schema Design",
    covers: "Query tuning and database design",
    domain: "database",
    icons: ["sql"],
    summary: "Design tables that stay correct and make slow queries fast for reasons you can show.",
    before: ["Add indexes by luck", "Store the same fact twice"],
    after: ["Normalise a schema", "Read an execution plan", "Measure before and after"],
    modules: [
      m("Design", "ER modelling; Normal forms; Constraints"),
      m("Advanced queries", "Window functions; CTEs; Subqueries"),
      m("Indexing", "B-tree indexes; Composite indexes; EXPLAIN"),
      m("Operations", "Transactions; Locks; Backup"),
    ],
    capstones: [
      p("Order history tuning", "You will cut a slow report down and prove it."),
      p("Clinic schema", "You will design for no double booking."),
      p("Ledger audit", "You will trace every change."),
    ],
    tools: ["MySQL Server", "mysql CLI", "MySQL Workbench"],
    roles: ["SQL Developer", "Database Support Associate", "Data Analyst"],
  },
];

// Indicative timings inside campus hours (Monday to Saturday, 8 AM to 8 PM).
const batchSchedule = [
  { batch: "Weekday morning", days: "Monday to Friday", time: "9:00 AM to 11:00 AM" },
  { batch: "Weekday evening", days: "Monday to Friday", time: "5:00 PM to 7:00 PM" },
  { batch: "Weekend", days: "Saturday", time: "10:00 AM to 2:00 PM" },
];

export const courses: Course[] = base.map(({ summary, icons, before, after, modules, capstones, tools, roles, ...c }) => {
  const d = courseDetails[c.slug];
  return {
    ...c,
    shortSummary: summary,
    longOverview: d.overview,
    duration: d.duration,
    mode: "Classroom & Hybrid",
    batchSchedule,
    thumbnail: coursePhoto[c.slug],
    elementIcon: icons,
    highlights: d.highlights,
    beforeAfterOutcomes: [...before.map((b, i) => ({ before: b, after: after[i] })), ...d.pairs.map((x) => ({ before: x.split("|")[0], after: x.split("|")[1] }))].slice(0, 4),
    syllabusModules: [...modules, ...d.modules.map((x) => m(x.split(": ")[0], x.split(": ")[1]))].slice(0, 8),
    capstoneProjects: capstones.map((x, i) => {
      const [features, deliverable] = d.builds[i].split("|");
      return { title: x.title, problem: x.brief, features, deliverable };
    }),
    toolsAndIDEs: tools,
    targetJobRoles: roles,
    prerequisites: d.prerequisites,
    faqs: d.faqs.map((x) => ({ q: x.split("|")[0], a: x.split("|")[1] })),
  };
});

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const domainName = (id: DomainId) => domains.find((d) => d.id === id)!.name;
