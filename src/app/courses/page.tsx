import { Catalog } from "@/components/courses/Catalog";
import { Callback } from "@/components/home/Callback";
import { Heading, Table } from "@/components/ui/Blocks";
import { SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { meta } from "@/lib/meta";

export const metadata = meta("/courses", "All Courses", "Programming, software, data, web, mobile and database courses in Nigdi, Pune, with a goal based track finder.");

const matrix: [string, string, string, string, string][] = [
  ["Languages", "C++, Java", "Python", "HTML, CSS, JavaScript, TypeScript, Java", "SQL"],
  ["Frameworks", "Spring, Spring Boot", "pandas, NumPy", "React, Angular, Android", "Stored programs"],
  ["Tools", "GCC, IntelliJ IDEA, Maven", "Power BI, Tableau, Jupyter", "VS Code, Android Studio, Git", "MySQL CLI, mysqldump"],
];

const communication = [
  ["Explain your project", "Two minutes, no slides, then questions."],
  ["Write at work", "A clear email, status note and bug report."],
  ["Group discussion", "Make your point and let others finish."],
  ["HR round", "Answer questions about yourself truthfully and calmly."],
];

export default function CoursesPage() {
  return (
    <>
      <section className="border-b border-line py-12 md:py-16">
        <div className="wrap">
          <p className="label mb-3">16 courses in 6 domains</p>
          <h1 className="h-hero max-w-3xl">Choose a course <span className="accent">without guessing.</span></h1>
          <p className="mt-4 max-w-2xl">Pick a goal to narrow the list, or browse by domain. Every course includes communication training and a domain internship.</p>
        </div>
      </section>
      <Catalog />
      <section className="section border-y border-line bg-band">
        <SectionReveal className="wrap">
          <Heading title={<>Technology stack <span className="accent">by domain</span></>} />
          <div className="mt-8"><Table caption="Technology by domain" head={["Layer", "Programming", "Data", "Web and mobile", "Database"]} rows={matrix} /></div>
        </SectionReveal>
      </section>
      <section className="section">
        <SectionReveal className="wrap">
          <Heading title={<>Three tracks <span className="accent">compared</span></>} />
          <div className="mt-8">
            <Table caption="Three tracks compared" head={["", "Foundation", "Full-Stack Career", "Analytics"]} rows={[
              ["First course", "Logic Building with C++", "Full-Stack Java Developer Program", "Python & BI Analytics Suite"],
              ["You spend your day", "Tracing and writing small programs", "Connecting screens, services and tables", "Cleaning data and explaining it"],
              ["Interviews tend to test", "Logic, loops, arrays", "OOPs, SQL, a project walk-through", "SQL, Excel, case questions"],
              ["Suits you if", "You are new to code", "You want to build whole products", "You like finding reasons in numbers"],
            ]} />
          </div>
        </SectionReveal>
      </section>
      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <Heading title={<>Communication skills, <span className="accent">built in</span></>} intro="Good code loses interviews when its writer cannot explain it. This runs inside every course." />
          <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {communication.map(([t, text]) => <StaggerItem key={t} className="card p-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm">{text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>
      <Callback />
    </>
  );
}
