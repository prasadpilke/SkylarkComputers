import { courses, domains } from "@/data/courses";
import { Catalog } from "../courses/Catalog";
import { LearningRoadmap } from "../home/LearningRoadmap";
import { SectionTitle } from "../placements/shared";
import { Table } from "../ui/Blocks";
import { StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { Tabs } from "../ui/Tabs";

const matrix = [
  ["Languages", "C++, Java", "Python", "HTML, CSS, JavaScript, TypeScript, Java", "SQL"],
  ["Frameworks", "Spring, Spring Boot", "pandas, NumPy", "React, Django, Android", "Stored programs"],
  ["Tools", "GCC, IntelliJ IDEA, Maven", "Power BI, Jupyter, TensorFlow", "VS Code, Android Studio, Git", "MySQL CLI, mysqldump"],
];

const compared = [
  ["First course", "Logic Building", "Full-Stack Java", "Data Analytics"],
  ["You spend your day", "Tracing and writing small programs", "Connecting screens, services and tables", "Cleaning data and explaining it"],
  ["Interviews tend to test", "Logic, loops, arrays", "OOPs, SQL, a project walk-through", "SQL, Excel, case questions"],
  ["Suits you if", "You are new to code", "You want to build whole products", "You like finding reasons in numbers"],
];

const communication = [
  ["Explain your project", "Two minutes, no slides, then questions."],
  ["Write at work", "A clear email, status note and bug report."],
  ["Group discussion", "Make your point and let others finish."],
  ["HR round", "Answer questions about yourself truthfully and calmly."],
];

export function Courses() {
  return (
    <section id="courses" aria-labelledby="courses-title">
      <div className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle id="courses-title" center eyebrow={`${courses.length} courses in ${domains.length} domains`} before="Choose a course" focus="without guessing." intro="Pick a goal to narrow the list, or browse by domain. Every course includes Communication Skills and a Domain Internship with Verified Certificate." />
          <Catalog />
        </div>
      </div>
      <LearningRoadmap />
      <div className="section">
        <div className="wrap">
          <Tabs label="More about the courses" tabs={[
            {
              label: "Compare tracks",
              content: <><SectionTitle sub before="Three tracks" focus="compared." /><div className="mt-6"><Table caption="Three tracks compared" head={["", "Foundation", "Full-Stack Career", "Analytics"]} rows={compared} /></div></>,
            },
            {
              label: "Technology stack",
              content: <><SectionTitle sub before="Technology stack" focus="by domain." /><div className="mt-6"><Table caption="Technology by domain" head={["Layer", "Programming", "Data", "Web and mobile", "Database"]} rows={matrix} /></div></>,
            },
            {
              label: "Communication skills",
              content: (
                <>
                  <SectionTitle sub before="Communication skills," focus="built in." intro="Good code loses interviews when its writer cannot explain it. This runs inside every course." />
                  <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {communication.map(([t, text]) => <StaggerItem key={t} className="card p-5"><h4 className="text-lg font-semibold">{t}</h4><p className="mt-2 text-sm">{text}</p></StaggerItem>)}
                  </StaggerList>
                </>
              ),
            },
          ]} />
        </div>
      </div>
    </section>
  );
}
