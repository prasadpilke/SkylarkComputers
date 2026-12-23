import { Alumni } from "@/components/home/Alumni";
import { Callback } from "@/components/home/Callback";
import { CampusVideo } from "@/components/home/CampusVideo";
import { CourseExplorer } from "@/components/home/CourseExplorer";
import { Credentials } from "@/components/home/Credentials";
import { Guides } from "@/components/home/Guides";
import { Hero } from "@/components/home/Hero";
import { LearningRoadmap } from "@/components/home/LearningRoadmap";
import { Preparation } from "@/components/home/Preparation";
import { Reviews } from "@/components/home/Reviews";
import { Stats } from "@/components/home/Stats";
import { WhySkylark } from "@/components/home/WhySkylark";
import { SectionReveal } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Alumni />
      <WhySkylark />
      <Preparation />
      <section className="section border-t border-line bg-band" id="courses">
        <div className="wrap">
          <SectionReveal className="mb-8 text-center">
            <h2 className="h-section ">Our IT Courses</h2>
            <p className="mt-2 leading-7">Pick a domain, then a course. Every course includes Communication Skills and a Domain Internship with Verified Certificate.</p>
          </SectionReveal>
          <CourseExplorer />
        </div>
      </section>
      <LearningRoadmap />
      <Credentials />
      <CampusVideo />
      <Reviews />
      <Guides />
      <Callback />
    </>
  );
}
