import { Alumni } from "@/components/home/Alumni";
import { Hero } from "@/components/home/Hero";
import { Preparation } from "@/components/home/Preparation";
import { Stats } from "@/components/home/Stats";
import { WhySkylark } from "@/components/home/WhySkylark";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Courses } from "@/components/sections/Courses";
import { Internships } from "@/components/sections/Internships";
import { Placements } from "@/components/sections/Placements";
import { Reviews } from "@/components/sections/Reviews";
import { faqSchema, JsonLd } from "@/components/ui/JsonLd";
import { PageTransition } from "@/components/ui/PageTransition";
import { internshipFaqs } from "@/data/internships";
import { contactFaqs } from "@/data/pages";
import { faqs } from "@/data/placements";

export const metadata = { alternates: { canonical: "/" } };

/** The whole site on one page. The order and ids of the sections match `nav` in src/data/site.ts. */
export default function HomePage() {
  return (
    <PageTransition>
      <JsonLd data={faqSchema([...contactFaqs, ...internshipFaqs, ...faqs])} />
      <div id="home">
        <Hero />
        <Stats />
        <Alumni />
        <WhySkylark />
        <Preparation />
      </div>
      <Courses />
      <Internships />
      <Placements />
      <Reviews />
      <About />
      <Contact />
    </PageTransition>
  );
}
