import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { FormButton } from "../forms/FormButton";
import { RotatingPhrase } from "./RotatingPhrase";

// The owner's photo wins as soon as public/hero-bg.png exists; until then a stock classroom photo stands in.
const background = existsSync(path.join(process.cwd(), "public", "hero-bg.png")) ? "/hero-bg.png" : "/photos/classroom.jpg";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-110px)] items-center overflow-hidden bg-abyss">
      <Image src={background} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-center lg:object-right" />
      <div className="absolute inset-0 -z-10 bg-abyss/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgb(10_22_40/0.96)_0%,rgb(10_22_40/0.9)_42%,rgb(10_22_40/0.25)_72%,rgb(10_22_40/0.1))]" />
      <div className="wrap py-16">
        <div className="max-w-2xl text-slate-100">
          <p className="rise border-l-2 border-gold pl-3 font-mono text-xs uppercase tracking-widest text-slate-200">Est. 2007 · Pradhikaran, Nigdi, Pune</p>
          <h1 className="h-hero rise mt-5 !text-white [animation-delay:70ms]">
            Pune&apos;s Most Trusted IT Training Institute for{" "}
            <RotatingPhrase phrases={["Practical Tech Skills.", "Enterprise Java & Spring.", "Python & BI Analytics.", "Full-Stack Engineering.", "Career-Ready Coding."]} />
          </h1>
          <p className="rise mt-6 max-w-xl text-base leading-8 [animation-delay:140ms] md:text-lg">
            Learn from Industry-Exposed Trainers | 10,000+ Candidates Trained | 50+ Hiring Partners | Built-In Communication &amp; Domain Internships.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:210ms]">
            <Link href="/#courses" className="btn border-champagne bg-champagne px-6 text-abyss hover:brightness-110">Explore IT Courses</Link>
            <FormButton formType="demo" label="Book Free Demo" title="Book a free demo" className="btn border-champagne px-6 text-white hover:bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
