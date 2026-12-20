"use client";

import { Fragment, type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import { RESUME } from "@/constants/resume-constants";
import { BulletList, JobBlock, SectionTitle } from "./resume-parts";
import { renderResumeText } from "./rich-text";

export const ResumeDocument: FC = () => (
  <motion.div {...revealProps(0.1)} className="mx-auto mt-8 max-w-4xl">
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-midnight shadow-2xl shadow-black/50">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400">
          Resume · HTML
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          A4 · 1 page
        </span>
      </div>

      <article
        aria-label={`${RESUME.name} resume`}
        className="bg-white px-5 py-7 text-[11px] leading-[1.4] text-neutral-900 sm:px-9 sm:py-10 sm:text-xs lg:px-12 lg:py-12 lg:text-[13px]"
        style={{
          fontFamily: 'Calibri, "Segoe UI", Arial, Helvetica, sans-serif',
        }}
      >
        <header className="border-b-2 border-neutral-900 pb-2.5">
          <h1 className="text-[28px] font-bold uppercase leading-none tracking-[0.02em] text-neutral-950 sm:text-[32px] lg:text-[36px]">
            {RESUME.name}
          </h1>
          <p className="mt-1 text-sm font-bold leading-tight text-neutral-800 sm:text-base lg:text-lg">
            {RESUME.role}
          </p>
          <div className="mt-2 space-y-0.5 text-[11px] leading-relaxed text-neutral-700 sm:text-xs lg:text-[13px]">
            {RESUME.contactRows.map((row, rowIndex) => (
              <p
                key={rowIndex}
                className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5"
              >
                {row.map((item, itemIndex) => (
                  <Fragment key={item.label}>
                    {itemIndex > 0 && (
                      <span aria-hidden className="text-neutral-400">
                        •
                      </span>
                    )}
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="underline-offset-2 transition-colors hover:text-neutral-950 hover:underline"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span>{item.label}</span>
                    )}
                  </Fragment>
                ))}
              </p>
            ))}
          </div>
        </header>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>PROFESSIONAL SUMMARY</SectionTitle>
          <p className="mt-2 text-justify leading-[1.45] text-neutral-800">
            {renderResumeText(RESUME.summary)}
          </p>
        </section>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>CORE SKILLS</SectionTitle>
          <div className="mt-2 space-y-0.5">
            {RESUME.skillGroups.map((group) => (
              <p key={group.label} className="leading-[1.4] text-neutral-800">
                <strong className="font-semibold text-neutral-950">
                  {group.label}:
                </strong>{" "}
                {group.items}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>EXPERIENCE</SectionTitle>
          <div className="mt-3 space-y-4">
            {RESUME.experience.map((job) => (
              <JobBlock key={`${job.company}-${job.dates}`} job={job} />
            ))}
          </div>
        </section>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>PROJECTS</SectionTitle>
          <div className="mt-3 space-y-4">
            {RESUME.projects.map((project) => (
              <div key={project.title}>
                <h3 className="text-[13px] font-bold leading-snug text-neutral-950 sm:text-sm lg:text-[15px]">
                  {project.title}
                </h3>
                <BulletList items={project.bullets} />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>EDUCATION</SectionTitle>
          <p className="mt-2 leading-[1.45]">
            <strong className="font-bold text-neutral-950">
              {RESUME.education.school} — {RESUME.education.degree}
            </strong>{" "}
            <span className="whitespace-nowrap text-neutral-600">
              | {RESUME.education.dates}
            </span>
          </p>
          <p className="mt-0.5 leading-[1.45] text-neutral-600">
            {RESUME.education.activities}
          </p>
        </section>

        <section className="mt-4 sm:mt-5">
          <SectionTitle>VOLUNTEER</SectionTitle>
          <p className="mt-2 leading-[1.45] text-neutral-700">
            {RESUME.volunteer}
          </p>
        </section>
      </article>
    </div>
  </motion.div>
);
