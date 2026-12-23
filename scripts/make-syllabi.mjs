// Builds a draft syllabus PDF per course into content/syllabi/. Run: npm run syllabi
import { mkdirSync, writeFileSync } from "node:fs";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { courseIncludes, courses, domainName } from "../src/data/courses.ts";

const navy = rgb(0.047, 0.047, 0.188);
const gold = rgb(0.859, 0.675, 0.192);
const grey = rgb(0.35, 0.37, 0.45);
mkdirSync("content/syllabi", { recursive: true });

for (const course of courses) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${course.title} - Draft syllabus`);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  let page;
  let y = 0;
  const addPage = () => {
    page = pdf.addPage([595, 842]);
    page.drawRectangle({ x: 0, y: 826, width: 595, height: 16, color: navy });
    page.drawRectangle({ x: 0, y: 822, width: 595, height: 4, color: gold });
    page.drawText("Skylark Computer, Nigdi, Pune  |  +91 7499599368  |  Draft syllabus", { x: 56, y: 36, size: 9, font: regular, color: grey });
    y = 778;
  };
  const write = (text, { size = 11, font = regular, color = navy, indent = 0, gap = 6 } = {}) => {
    const lines = [];
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) > 483 - indent && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    for (const l of lines) {
      if (y < 70) addPage();
      page.drawText(l, { x: 56 + indent, y, size, font, color });
      y -= size * 1.45;
    }
    y -= gap;
  };
  const heading = (t) => {
    if (y < 140) addPage();
    y -= 8;
    write(t, { size: 14, font: bold });
  };

  addPage();
  write("DRAFT SYLLABUS", { size: 10, font: bold, color: grey });
  write(course.title, { size: 24, font: bold });
  write(`${domainName(course.domain)}. ${course.covers}.`, { color: grey });
  write(course.shortSummary);
  heading("Modules");
  course.syllabusModules.forEach((m, i) => {
    write(`MOD-${String(i + 1).padStart(2, "0")}  ${m.title}`, { font: bold, gap: 1 });
    write(m.topics.join(", "), { indent: 14 });
  });
  heading("Capstone briefs");
  course.capstoneProjects.forEach((c) => write(`${c.title}. ${c.problem} Features: ${c.features}. Deliverable: ${c.deliverable}.`));
  heading("Tools");
  write(course.toolsAndIDEs.join(", "));
  heading("Target job roles");
  write(course.targetJobRoles.join(", "));
  heading("Included");
  write(courseIncludes);
  write("Modules may change. The final syllabus, batch and fees are confirmed in writing at enrolment.", { size: 9, color: grey });
  writeFileSync(`content/syllabi/${course.slug}.pdf`, await pdf.save());
  console.log("wrote", course.slug);
}
