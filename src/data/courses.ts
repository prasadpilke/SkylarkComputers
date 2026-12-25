// Curriculum drafts for owner review. Durations and batch timings are indicative (see CONTENT_TODO.md).
export const domains = [
  { id: "dsa", name: "DSA & Core Logic" },
  { id: "fullstack", name: "Full-Stack Development" },
  { id: "data", name: "Data Science, Analytics & AI/ML" },
  { id: "systems", name: "Database, Mobile & IoT" },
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

export const courseIncludes = "Communication skills training and a domain internship with certificate are part of every course.";

// Indicative timings inside campus hours (Monday to Saturday, 8 AM to 8 PM).
export const batchSchedule = [
  { batch: "Weekday morning", days: "Monday to Friday", time: "9:00 AM to 11:00 AM" },
  { batch: "Weekday evening", days: "Monday to Friday", time: "5:00 PM to 7:00 PM" },
  { batch: "Weekend", days: "Saturday", time: "10:00 AM to 2:00 PM" },
];

type Raw = {
  slug: string; title: string; domain: DomainId; covers: string; duration: string; icons: string[]; photo: [string, string];
  summary: string; overview: string; highlights: string[]; prerequisites: string[];
  /** "Before | After" */
  pairs: string[];
  /** "Title: topic; topic" */
  modules: string[];
  /** "Title | problem | features | data or API deliverable" */
  projects: string[];
  tools: string[]; roles: string[];
  /** "Question | Answer" */
  faqs: string[];
};

const raw: Raw[] = [
  {
    slug: "dsa-with-c", title: "DSA with C", domain: "dsa", covers: "Data structures and algorithms in C", duration: "3 to 4 months", icons: ["c", "dsa"], photo: ["/photos/cpp.jpg", "Program code on a screen"],
    summary: "Build every structure by hand in C, so pointers and memory stop being a mystery.",
    overview: "C gives you nothing for free, which is why it teaches data structures well. You allocate memory yourself, link your own nodes and free them again, then use those structures to solve coding-round questions.",
    highlights: ["Pointers drawn before they are typed", "Every structure written from scratch", "Memory faults traced with a debugger", "Weekly timed problem sets"],
    prerequisites: ["Loops and functions in any language", "Willingness to practise between classes"],
    pairs: ["Avoid pointers|Explain and draw what each pointer holds", "Crash with no idea why|Find the faulty access in GDB", "Know sorting by name only|Write and compare sorting methods", "Run out of time|Finish timed questions with working code"],
    modules: ["C refresher and pointers: Functions; Pointers; Arrays; Structures", "Dynamic memory: malloc and free; Memory leaks; Dynamic arrays", "Linked lists: Singly; Doubly; Circular; Common interview cases", "Stacks and queues: Array and list versions; Expression evaluation; Circular queue", "Trees and hashing: Binary search tree; Traversals; Heaps; Hash tables", "Sorting, searching and graphs: Big O; Merge and quick sort; Binary search; BFS and DFS"],
    projects: ["Contact directory | Store and find contacts fast as the list grows. | Add, delete, search by prefix, sorted listing | Binary search tree saved to a file", "Print job queue | Serve jobs in order without losing urgent ones. | Priorities, cancellation, job history | Priority queue with a log file", "Metro route finder | Find the shortest path between stations. | Station map, shortest route, stop count | Graph loaded from a text file"],
    tools: ["GCC", "GDB", "VS Code", "Git"], roles: ["Programmer Trainee", "Embedded Software Trainee", "Graduate Engineer Trainee"],
    faqs: ["Why C and not C++?|C makes you build each structure yourself. Choose C++ if you want the STL as well.", "Do I need to know pointers already?|No. They are taught from the start of the course.", "Is this useful for college exams?|The structures match most first data structures papers.", "What can I take next?|DSA with C++ or Java, or a full-stack course."],
  },
  {
    slug: "dsa-with-cpp", title: "DSA with C++", domain: "dsa", covers: "Data structures, algorithms and the STL", duration: "3 to 4 months", icons: ["cpp", "dsa"], photo: ["/photos/desk.jpg", "Code on a screen"],
    summary: "Learn the structures, then use the C++ STL to solve coding rounds quickly and correctly.",
    overview: "You first see how a structure works inside, then use the STL container that provides it. Each problem ends with its time and space cost said aloud, the way an interviewer asks for it.",
    highlights: ["STL used with its costs explained", "Problems grouped by pattern", "Mock coding rounds", "Talking through solutions"],
    prerequisites: ["Basic C or C++", "Arrays and functions"],
    pairs: ["Reach for two nested loops|Pick a structure and say why", "Use vector for everything|Choose between set, map, deque and heap", "Memorise answers|Rebuild a solution from its pattern", "Freeze in coding tests|Plan, code and test against a timer"],
    modules: ["C++ and complexity: References; Templates; Classes; Big O", "Arrays and strings: Prefix sums; Two pointers; Sliding window", "Linear structures: Linked lists; Stacks; Queues; Hashing", "Trees and heaps: Binary trees; BST; Priority queue; Tries", "Graphs: BFS; DFS; Shortest paths; Topological order", "Problem patterns: Recursion; Greedy; Dynamic programming; Mock rounds"],
    projects: ["Autocomplete engine | Suggest words as the user types. | Prefix search, ranking by use | Trie loaded from a word list", "Task scheduler | Run dependent jobs in a valid order. | Priorities, dependencies, cycle detection | Graph and priority queue with tests", "Undo history | Let an editor step backwards and forwards. | Undo, redo, limited history | Stack and deque implementation with tests"],
    tools: ["GCC", "GDB", "VS Code", "Git"], roles: ["Software Developer Trainee", "Programmer Analyst", "C++ Developer Trainee"],
    faqs: ["Is the STL allowed in interviews?|Usually yes, but you should know what each container does inside.", "Do you teach C++ from zero?|Basics are revised. Start with Logic Building if you have never coded.", "Is dynamic programming included?|Yes, from introductory to intermediate level.", "Is this only for product companies?|No. Many service company tests ask the same patterns."],
  },
  {
    slug: "dsa-with-java", title: "DSA with Java", domain: "dsa", covers: "Data structures, algorithms and Java collections", duration: "3 to 4 months", icons: ["java", "dsa"], photo: ["/photos/pair.jpg", "Two people going through code on a laptop"],
    summary: "Data structures and coding rounds in Java, with the collections framework you will use at work.",
    overview: "You build the key structures in Java classes, then learn where the collections framework already provides them. It suits students who want one language for both interviews and backend development.",
    highlights: ["Object-oriented implementations", "Collections framework in depth", "Unit tests for each structure", "Mock interview rounds"],
    prerequisites: ["Basic Java or another OOP language", "Loops and methods"],
    pairs: ["Use ArrayList for everything|Choose the right collection and defend it", "Write untested code|Check edge cases with unit tests", "Confuse recursion|Trace the call stack on paper", "Stall when a question changes|Adapt a known pattern"],
    modules: ["Java for problem solving: Classes; Generics; equals and hashCode; Big O", "Arrays and strings: StringBuilder; Two pointers; Sliding window", "Lists, stacks and queues: LinkedList; Deque; Monotonic stack", "Maps and sets: HashMap internals; TreeMap; Frequency problems", "Trees, heaps and graphs: BST; PriorityQueue; BFS and DFS", "Algorithms and rounds: Sorting; Binary search; Dynamic programming; Timed sets"],
    projects: ["LRU cache | Keep recent items fast within a size limit. | Get, put, eviction, statistics | Map and linked list class with unit tests", "Leaderboard | Rank players as scores change. | Update, top ten, rank lookup | Sorted map service with tests", "Delivery router | Pick the shortest delivery path. | Weighted map, route and cost | Dijkstra over a graph read from a file"],
    tools: ["JDK", "IntelliJ IDEA", "JUnit", "Git"], roles: ["Java Developer Trainee", "Software Developer Trainee", "Programmer Analyst"],
    faqs: ["Java or C++ for interviews?|Both are accepted. Pick Java if you plan backend work.", "Is Spring taught here?|No. See Full-Stack Java.", "Do I need Java experience?|Basics help. OOP ideas are revised in the first module.", "How much practice is expected at home?|A few problems between sessions makes a clear difference."],
  },
  {
    slug: "dsa-with-python", title: "DSA with Python", domain: "dsa", covers: "Data structures and algorithms in Python", duration: "3 to 4 months", icons: ["python", "dsa"], photo: ["/photos/study.jpg", "A student studying at a desk"],
    summary: "Short, readable code so you can concentrate on the idea behind each algorithm.",
    overview: "Python keeps the syntax out of the way. You still build structures yourself, then learn what lists, dicts, sets, deque and heapq cost, so convenient code does not become slow code.",
    highlights: ["Built-in costs explained", "Structures written as classes", "Pattern-based practice", "Timed coding rounds"],
    prerequisites: ["Basic Python or any language", "Comfort with functions"],
    pairs: ["Search lists inside loops|Use a dict or set where it matters", "Copy one-line tricks|Explain the cost of every line", "Fear recursion|Write a base case first and trace it", "Guess at test cases|List edge cases before coding"],
    modules: ["Python and complexity: Lists; Tuples; Classes; Big O", "Strings and arrays: Slicing cost; Two pointers; Sliding window", "Hashing: dict; set; Counting patterns", "Linear structures: Linked lists; Stack; deque", "Trees and graphs: BST; heapq; BFS and DFS", "Algorithms and rounds: Sorting; Binary search; Dynamic programming; Mock rounds"],
    projects: ["Spell suggester | Offer corrections for a misspelt word. | Distance score, top suggestions | Dynamic programming with a word file", "Ticket triage | Handle the most urgent ticket first. | Add, re-prioritise, close | Heap-backed queue with JSON storage", "Friend suggester | Recommend people through mutual contacts. | Network load, ranked suggestions | Graph traversal with tests"],
    tools: ["Python", "VS Code", "pytest", "Git"], roles: ["Python Developer Trainee", "Software Developer Trainee", "Data Engineering Trainee"],
    faqs: ["Can I use Python in coding rounds?|Most tests allow it. Check the rules of the company you apply to.", "Is it slower than C++?|Yes, so choosing the right algorithm matters even more.", "Do I need maths?|School arithmetic and logic are enough to begin.", "What comes next?|Full-Stack Python or Data Science."],
  },
  {
    slug: "logic-building", title: "Logic Building", domain: "dsa", covers: "Programming fundamentals and problem solving", duration: "8 to 10 weeks", icons: ["c", "cpp"], photo: ["/photos/classroom.jpg", "A class facing a projector screen"],
    summary: "Break a problem into steps on paper, write it, then trace why it works.",
    overview: "This is the first course for anyone who has not coded, or has coded by copying. Each problem is drawn as steps, traced by hand and only then typed.",
    highlights: ["No coding background needed", "Dry-run table for every program", "Pattern and array practice", "Debugger from the first month"],
    prerequisites: ["Basic computer use", "School-level arithmetic"],
    pairs: ["Copy a loop and get stuck when it changes|Write the loop from the problem", "Guess why output is wrong|Dry run and find the line", "Skip written rounds|Solve them on paper first", "Read code with difficulty|Say what unfamiliar code prints"],
    modules: ["Thinking in steps: Flowcharts; Pseudocode; Input and output; Data types", "Decisions: Operators; if and else; switch", "Loops: for and while; Nested loops; Patterns; Dry-run tables", "Functions: Parameters; Return values; Recursion", "Arrays and strings: Searching; Sorting by hand; Character arrays", "Practice and files: Debugging; Saving records; Timed questions"],
    projects: ["Library register | Track books and late fines. | Issue, return, fine calculation | Text file of records", "Seat reservation | Stop one seat being sold twice. | Seat map, waiting list, cancellation | Bookings that survive a restart", "Canteen billing | Total bills and close the day. | Menu, discounts, day summary | Daily sales file and report"],
    tools: ["GCC", "VS Code", "Code::Blocks"], roles: ["Programmer Trainee", "QA Trainee"],
    faqs: ["I am weak at maths. Can I join?|Yes. Problems use everyday arithmetic and are practised until clear.", "Which language is used?|C and C++.", "Do we get written practice?|Yes, on paper first and then at the computer.", "What should I take after this?|Any DSA course or a full-stack course."],
  },
  {
    slug: "full-stack-java", title: "Full-Stack Java", domain: "fullstack", covers: "Java, Spring Boot, React and MySQL", duration: "6 to 7 months", icons: ["java", "springboot"], photo: ["/photos/java.jpg", "Laptop with a code editor open on a desk"],
    summary: "Build one product from database to screen with Java, Spring Boot, React and MySQL.",
    overview: "You learn Core Java and object design properly, then add SQL, Spring Boot services and a React front end, so you can follow a button click all the way to a row and back.",
    highlights: ["Object design before frameworks", "JDBC before JPA", "Login and roles in Spring Boot", "Deployed capstone"],
    prerequisites: ["Basic programming", "Time to practise between classes"],
    pairs: ["Know syntax but no complete app|Ship a working web app", "Cannot connect page to server|Explain a request end to end", "Copy configuration|Say what each annotation does", "Nothing to show|Show code with commit history"],
    modules: ["Core Java and OOPs: Classes; Inheritance; Interfaces; Exceptions", "Collections and JDBC: List, Set and Map; Streams; Prepared statements; Transactions", "Web basics: HTML; CSS; JavaScript; HTTP", "Spring Boot: REST controllers; JPA; Validation; Security", "React: Components; State; Forms; API calls", "Delivery: JUnit; Git workflow; Deployment"],
    projects: ["Service desk | Track complaints until they are closed. | Raise, assign, close, history | Secured REST API with ticket tables", "Online food ordering | Take orders without losing any. | Catalogue, cart, order status | Order service with transactions", "Course enrolment portal | Manage seats and fee records. | Sign-up, seat limits, admin screens | Role-based API and MySQL schema"],
    tools: ["JDK", "IntelliJ IDEA", "Maven", "MySQL", "Postman", "Git"], roles: ["Java Developer", "Full Stack Developer", "Backend Developer Trainee"],
    faqs: ["Is Core Java covered from the start?|Yes. It begins with the basics before object design.", "Can a beginner join?|Yes, though taking Logic Building first makes it easier.", "Do I need SQL first?|No. It is taught inside the course.", "Will I deploy my project?|Yes, at least one capstone is deployed."],
  },
  {
    slug: "full-stack-python", title: "Full-Stack Python", domain: "fullstack", covers: "Python, Django, REST APIs, React and SQL", duration: "5 to 6 months", icons: ["python", "react"], photo: ["/photos/team.jpg", "Students working through code together"],
    summary: "Web applications with Python and Django on the server and React on the screen.",
    overview: "You start with solid Python, then design database models, build APIs with Django and connect a React front end. The course ends with a deployed application you can explain.",
    highlights: ["Python fundamentals first", "Django models and admin", "REST APIs with authentication", "Live deployment"],
    prerequisites: ["Basic computer use", "Some coding exposure helps"],
    pairs: ["Write single-file scripts|Organise a project into apps and modules", "Store data in lists|Model it in a database", "Test by clicking|Write automated tests", "Keep work on one laptop|Put it online with Git"],
    modules: ["Python core: Data types; Functions; OOP; Virtual environments", "Databases: SQL; Relationships; Django ORM; Migrations", "Django: URLs and views; Templates; Forms; Admin", "REST APIs: Serializers; Authentication; Permissions", "Front end: HTML and CSS; JavaScript; React basics", "Delivery: Tests; Git; Environment settings; Deployment"],
    projects: ["Clinic appointments | Prevent double booking. | Slots, booking, reminders list | API with a unique slot rule", "Society dues portal | Show who has paid and who has not. | Flat-wise dues, receipts, notices | Protected routes and dues tables", "Placement tracker | Follow each application round. | Openings, status, filters | Django API with role access"],
    tools: ["Python", "VS Code", "Django", "Postman", "Git"], roles: ["Python Developer", "Full Stack Developer Trainee", "Backend Developer Trainee"],
    faqs: ["Django or Flask?|Django is taught in depth. Flask is introduced.", "Is front end included?|Yes, HTML, CSS, JavaScript and React basics.", "Do I need prior Python?|No. It is the first module.", "Is deployment taught?|Yes, for your capstone."],
  },
  {
    slug: "full-stack-web-development", title: "Full-Stack Web Development", domain: "fullstack", covers: "HTML5, CSS3, JavaScript, React and Node.js", duration: "5 to 6 months", icons: ["react", "html5"], photo: ["/photos/web.jpg", "Laptop and monitor set up for web development"],
    summary: "Pages that work on a small phone, React apps and a server you can send as a link.",
    overview: "You start with plain HTML and CSS, add JavaScript and React, then build a small Node.js server with a database. Work goes online early, so your resume carries links that open.",
    highlights: ["Phone-first layouts", "Accessibility basics", "React with routing and forms", "Live deployment of projects"],
    prerequisites: ["No coding background needed", "Comfort using a browser"],
    pairs: ["Watch tutorials with nothing live|Publish your own sites", "See layouts break on phones|Build responsive screens", "Find API calls confusing|Fetch data and handle errors", "Overwrite files|Keep a clean Git history"],
    modules: ["HTML5: Semantic tags; Forms; Media", "CSS3: Box model; Flexbox; Grid; Responsive rules", "JavaScript: Scope; Arrays and objects; DOM; Async and fetch", "React: Components; Hooks; Routing; Forms", "Server: Node.js; Express routes; Database tables; Auth basics", "Delivery: Git; Testing; Hosting"],
    projects: ["Tiffin ordering site | Take weekly meal orders. | Menu, cart, order status | Orders API and table", "Event ticket booking | Sell seats on a phone. | Seat choice, checkout, ticket view | Endpoint that rejects a taken seat", "Portfolio with blog | Show your work to employers. | Responsive pages, contact form | Deployed site with stored messages"],
    tools: ["VS Code", "Chrome DevTools", "Node.js", "Git", "GitHub"], roles: ["Web Developer", "Front-End Developer", "UI Developer"],
    faqs: ["How is this different from Full-Stack Java?|The server here is Node.js and the focus is the web front end.", "Do I need a powerful laptop?|No. Lab computers are also available.", "Are projects put online?|Yes, and linked from your resume.", "Is design taught?|Layout and readability basics, not graphic design."],
  },
  {
    slug: "data-science", title: "Data Science", domain: "data", covers: "Python, statistics, pandas and machine learning basics", duration: "5 to 6 months", icons: ["python", "pandas"], photo: ["/photos/data.jpg", "Analytics dashboard with charts on a laptop"],
    summary: "Clean real data, test ideas with statistics and build models you can explain.",
    overview: "You learn Python and statistics first, then pandas for messy data and the basic machine learning methods. Each result must be explained in plain words, including where it can be wrong.",
    highlights: ["Statistics in plain language", "Messy datasets, not toy ones", "Model checking before claims", "Presentation of findings"],
    prerequisites: ["School-level maths", "Some coding exposure helps"],
    pairs: ["Trust data as it arrives|Check and clean it first", "Quote averages only|Describe spread and sampling", "Run a model blindly|Say how it was tested", "Show code to managers|Explain the finding"],
    modules: ["Python for data: Types; Functions; NumPy", "Data handling: pandas; Cleaning; Joins; Group by", "Statistics: Distributions; Sampling; Correlation; Hypothesis tests", "Visualisation: Matplotlib; Chart choice; Story", "Machine learning: Regression; Classification; Clustering", "Evaluation: Train and test split; Metrics; Overfitting"],
    projects: ["House price estimate | Estimate a price from features. | Cleaning, model, error report | Notebook and a saved model", "Student risk signals | Spot who may need help early. | Attendance and marks analysis | Classifier with a fairness note", "Shop demand forecast | Plan stock for the season. | Trends and seasonal view | Forecast notebook and summary"],
    tools: ["Python", "Jupyter", "pandas", "scikit-learn", "Git"], roles: ["Junior Data Scientist", "Data Analyst", "ML Trainee"],
    faqs: ["How is this different from Data Analytics?|It goes into statistics and predictive models.", "Do I need advanced maths?|No. What is needed is taught alongside.", "Is AI/ML covered fully?|The basics. The AI / ML course goes deeper.", "Will I have a portfolio?|Yes, three projects with notes."],
  },
  {
    slug: "data-analytics", title: "Data Analytics", domain: "data", covers: "Excel, SQL, Python and Power BI", duration: "4 to 5 months", icons: ["powerbi", "pandas"], photo: ["/photos/lab.jpg", "Students working in a computer classroom"],
    summary: "Turn a messy sheet into a dashboard that answers a real question.",
    overview: "You work from spreadsheets to SQL, clean data with Python and build Power BI dashboards. Every chart has to be defended in plain words.",
    highlights: ["Excel to SQL to dashboards", "DAX on a proper data model", "A findings note with each report", "No earlier coding required"],
    prerequisites: ["Basic Excel use", "No coding required"],
    pairs: ["Build reports by hand|Refresh them from a model", "Freeze on large files|Query them with SQL", "Pick charts by looks|Pick them by the question", "Report unchecked numbers|Test totals against the source"],
    modules: ["Excel for analysis: Lookups; Pivot tables; Cleaning", "SQL: Filters; Joins; Grouping; Window functions", "Python: pandas basics; Files; Automation", "Statistics: Averages; Spread; Common traps", "Power BI: Power Query; Data model; DAX; Publishing", "Presenting: Chart choice; Layout; Findings talk"],
    projects: ["Kirana sales review | Find slow stock across shops. | Cleaning, season view | Star schema and dashboard", "Bus route load study | Show crowded routes and hours. | Route and hour comparisons | Trip table model and report", "Attendance insights | Find patterns in class data. | Drill-down by batch | DAX measures and summary page"],
    tools: ["Excel", "MySQL", "Python", "Power BI Desktop"], roles: ["Data Analyst", "BI Developer Trainee", "MIS Executive"],
    faqs: ["Can a commerce or arts student join?|Yes. The course starts from spreadsheets.", "Is Python compulsory?|It is part of the course and taught from the basics.", "Do I need a Power BI licence?|Power BI Desktop is free to use.", "What will I show in interviews?|Three dashboards and the reasoning behind each."],
  },
  {
    slug: "ai-ml", title: "AI / ML", domain: "data", covers: "Machine learning and neural networks with Python", duration: "5 to 6 months", icons: ["tensorflow", "python"], photo: ["/photos/group.jpg", "A small group working together"],
    summary: "Train, test and explain machine learning models, from regression to neural networks.",
    overview: "You learn how a model learns before using a library that does it for you. Classic methods come first, then neural networks with TensorFlow, with testing and limits discussed for every model.",
    highlights: ["Maths explained where it is used", "Classic ML before deep learning", "Honest model evaluation", "A model served through an API"],
    prerequisites: ["Python basics", "School-level maths"],
    pairs: ["Call a library without knowing why|Explain what the model learns", "Celebrate training accuracy|Test on unseen data", "Keep models in notebooks|Serve one through an API", "Ignore bias|State where a model should not be used"],
    modules: ["Foundations: NumPy; pandas; Linear algebra ideas; Probability", "Supervised learning: Regression; Trees; Ensembles", "Unsupervised learning: Clustering; Dimensionality reduction", "Evaluation: Cross-validation; Metrics; Overfitting", "Neural networks: Layers; Training; Images; Text basics", "Deployment: Saving models; A small API; Monitoring"],
    projects: ["Spam message filter | Separate spam from real messages. | Text cleaning, classifier, metrics | Prediction API", "Plant leaf checker | Flag diseased leaves from photos. | Image training, confidence score | TensorFlow model and demo page", "Product recommender | Suggest items from past choices. | Similarity scoring, top five | Recommendation service"],
    tools: ["Python", "Jupyter", "scikit-learn", "TensorFlow", "Git"], roles: ["ML Engineer Trainee", "AI Developer Trainee", "Data Analyst"],
    faqs: ["Do I need Python first?|Basics are needed. Ask about a short bridge before joining.", "Is a GPU required?|No. Course projects run on ordinary machines or free cloud notebooks.", "Are chatbots covered?|Language model basics are introduced.", "Is a job guaranteed?|No. We prepare you and help you apply."],
  },
  {
    slug: "database", title: "Database", domain: "systems", covers: "MySQL, SQL and schema design", duration: "8 to 10 weeks", icons: ["mysql"], photo: ["/photos/mysql.jpg", "Card index drawers, a picture of organised records"],
    summary: "Design tables from a requirement and write SQL until joins and indexes feel ordinary.",
    overview: "You design schemas, type queries at the MySQL command line, read execution plans and practise backup and restore before you need them.",
    highlights: ["Command line throughout", "ER diagrams from requirements", "EXPLAIN on slow queries", "Restore drills"],
    prerequisites: ["Basic computer use", "No earlier SQL required"],
    pairs: ["Store the same fact twice|Normalise the schema", "Get duplicates from joins|Predict the row count", "Add indexes by luck|Read the plan first", "Never restore a backup|Dump and restore from the terminal"],
    modules: ["Schema basics: Data types; Keys; Constraints", "Queries: Filtering; Joins; Grouping; Subqueries", "Design: ER diagrams; Normal forms; Views", "Advanced SQL: Window functions; CTEs", "Stored programs: Procedures; Triggers; Transactions", "Speed and safety: Indexes; EXPLAIN; Users; Backup"],
    projects: ["Passbook schema | Move money without losing a rupee. | Accounts, transfers, statements | Transactions and constraints", "Hospital records | Keep a trail of every change. | Patients, visits, audit | Triggers and stored procedures", "Exam result store | Produce rank reports quickly. | Marks, ranks, reports | Index plan with timings"],
    tools: ["MySQL Server", "mysql CLI", "MySQL Workbench"], roles: ["SQL Developer", "Database Support Associate", "Junior DBA"],
    faqs: ["Is this enough for a DBA job?|It is a base for junior SQL and support roles, not a full DBA programme.", "Are other databases covered?|The course teaches MySQL. Most SQL carries over.", "Do I need coding first?|No.", "Is it useful with Java or Python?|Yes. Many students take it alongside."],
  },
  {
    slug: "android", title: "Android", domain: "systems", covers: "Android app development", duration: "4 to 5 months", icons: ["android"], photo: ["/photos/android.jpg", "Android phone showing app icons"],
    summary: "Native apps that keep working offline, tested on a real phone and packaged as an APK.",
    overview: "You build screens, store data on the phone, call a server and package a signed APK. Testing happens on a real device, where rotation and weak networks show what an emulator hides.",
    highlights: ["Testing on a physical phone", "Offline storage", "Crash log reading", "A signed APK for each project"],
    prerequisites: ["Basic Java or another OOP language", "An Android phone helps"],
    pairs: ["Follow videos only|Build your own screens", "Crash on rotation|Handle the lifecycle", "Freeze during downloads|Move work off the main thread", "Never test on a phone|Carry your APK to interviews"],
    modules: ["Android Studio and UI: Project structure; Layouts; Material components", "Activities: Lifecycle; Intents; Fragments", "Lists and storage: RecyclerView; Room; Preferences", "Networking: Retrofit; JSON; Background work", "Firebase: Sign-in; Cloud data; Notifications", "Release: Permissions; Crash logs; Signing"],
    projects: ["Attendance marker | Take roll without a network. | Offline list, sync | Room database and sync endpoint", "Bus timing app | Find the next bus. | Stop search, saved routes | REST calls with caching", "Expense splitter | Share hostel bills fairly. | Groups, balances, export | Local database"],
    tools: ["Android Studio", "Gradle", "Firebase", "Git"], roles: ["Android Developer", "Mobile App Trainee", "Mobile QA Tester"],
    faqs: ["Java or Kotlin?|Confirm the current batch language at the demo.", "Can I publish to the Play Store?|You learn the checklist. Publishing needs your own developer account.", "Is iOS included?|No.", "Do I need a powerful computer?|More memory helps; lab computers are available."],
  },
  {
    slug: "iot", title: "IoT", domain: "systems", covers: "Internet of Things with Arduino and sensors", duration: "3 to 4 months", icons: ["iot"], photo: ["/photos/mentor.jpg", "A trainer and student at a laptop"],
    summary: "Read sensors, control devices and send the data somewhere useful.",
    overview: "You wire sensors to a microcontroller, write the code that reads them and send readings over a network to a dashboard. Fault finding covers both the wiring and the program.",
    highlights: ["Hands-on boards and sensors", "Embedded C basics", "Wi-Fi and data publishing", "Circuit and code debugging"],
    prerequisites: ["Basic programming helps", "No electronics background needed"],
    pairs: ["Fear wiring|Build a safe circuit from a diagram", "Know code only on screen|Make hardware respond", "Lose readings|Store and chart them", "Blame the board|Test wiring and code separately"],
    modules: ["Electronics basics: Voltage; Resistors; Breadboards; Safety", "Arduino programming: Digital and analog pins; Timing; Serial monitor", "Sensors and actuators: Temperature; Distance; Relays; Motors", "Connectivity: Wi-Fi modules; HTTP; MQTT", "Data and dashboards: Logging; Charts; Alerts", "Project build: Enclosure; Power; Testing"],
    projects: ["Smart plant watering | Water only when the soil is dry. | Moisture reading, pump control | Readings logged to a dashboard", "Room monitor | Warn when a room overheats. | Temperature alerts, history | MQTT data feed", "Parking slot counter | Show free spaces at the gate. | Distance sensing, display | Slot status over the network"],
    tools: ["Arduino IDE", "Serial Monitor", "MQTT", "Git"], roles: ["IoT Developer Trainee", "Embedded Systems Trainee", "Technical Support Engineer"],
    faqs: ["Are kits provided?|Ask at the demo which boards are available in the lab.", "Do I need electronics knowledge?|No. It is taught from the basics.", "Which language is used?|Arduino C and C++.", "Is Raspberry Pi included?|It is introduced."],
  },
];

const pair = (s: string) => s.split("|").map((x) => x.trim());

export const courses: Course[] = raw.map((c) => ({
  slug: c.slug,
  title: c.title,
  covers: c.covers,
  domain: c.domain,
  shortSummary: c.summary,
  longOverview: c.overview,
  duration: c.duration,
  mode: "Classroom & Hybrid",
  batchSchedule,
  thumbnail: { src: c.photo[0], alt: c.photo[1] },
  elementIcon: c.icons,
  highlights: c.highlights,
  beforeAfterOutcomes: c.pairs.map((x) => ({ before: pair(x)[0], after: pair(x)[1] })),
  syllabusModules: c.modules.map((x) => ({ title: x.split(": ")[0], topics: x.split(": ")[1].split("; ") })),
  capstoneProjects: c.projects.map((x) => {
    const [title, problem, features, deliverable] = pair(x);
    return { title, problem, features, deliverable };
  }),
  toolsAndIDEs: c.tools,
  targetJobRoles: c.roles,
  prerequisites: c.prerequisites,
  faqs: c.faqs.map((x) => ({ q: pair(x)[0], a: pair(x)[1] })),
}));

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const domainName = (id: DomainId) => domains.find((d) => d.id === id)!.name;
