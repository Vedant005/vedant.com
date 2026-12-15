import React from "react";

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
};

const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    company: "CodeCarrot",
    period: "June 2025 - November 2025",
    location: "",
    highlights: [
      "Worked on Node.js, Express.js, PostgreSQL, Vue.js, Tailwind CSS, TypeScript, and Docker.",
      "Built a standalone DB migrator service, cutting cold-start times by 25% and improving multi-service deployment reliability.",
      "Implemented scalable cursor-based pagination, improving API performance backed by 40+ integration tests.",
      "Implemented sitemap.xml generation for documentation, improving SEO discoverability and indexing efficiency.",
      "Built full internationalization (i18n) support for UI pages, enabling multi-language adoption and global accessibility.",
      "Implemented a centralized utility for validating blacklisted email domains using environment variables, strengthening input validation and security controls.",
      "Reorganized Docker CI/Dev setup, improving clarity and reducing onboarding time.",
    ],
  },
  {
    role: "Software Intern",
    company: "Mira Advanced Engineering",
    period: "Jan 2024 — March 2024",
    location: "",
    highlights: [ ],
  },

];

export default function Experience() {
  return (
    <section id="experience" className="py-10 scroll-mt-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          Experience
        </h2>
        <span className="text-xs font-mono text-zinc-500">timeline</span>
      </div>

      <div className="relative border-l border-zinc-800 ml-2 pl-6 space-y-8">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-zinc-700 bg-zinc-900 ring-4 ring-[#0a0a0a]" />

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 className="text-base font-semibold text-zinc-100">
                  {exp.role}
                </h3>
                <p className="text-sm text-emerald-400/90 font-medium">
                  {exp.company}
                  {exp.location ? (
                    <span className="text-zinc-500 font-normal">
                      {" "}
                      · {exp.location}
                    </span>
                  ) : null}
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500 shrink-0">
                {exp.period}
              </span>
            </div>

            {exp.highlights.length > 0 && (
              <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-400 leading-relaxed">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-zinc-600 select-none mt-0.5">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
