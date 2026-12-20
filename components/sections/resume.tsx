"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { revealProps } from "@/animations/scroll-animations";
import { ResumeDocument } from "@/components/resume/resume-document";
import { SectionHeader } from "@/components/ui/section-header";
import {
  RESUME_PDF_FILENAME,
  RESUME_PDF_PATH,
} from "@/constants/resume-constants";
import { asset } from "@/helpers/asset-helpers";

export const Resume: FC = () => (
  <section
    id="resume"
    className="c-space section-spacing relative overflow-hidden"
  >
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-lavender/15 blur-[140px]" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-aqua/10 blur-[140px]" />
    </div>

    <SectionHeader
      eyebrow="resume · 01"
      title={
        <>
          One page.{" "}
          <span className="text-gradient">All signal.</span>
        </>
      }
      hint={["HTML", "PDF"]}
    />

    <motion.div
      {...revealProps()}
      className="mt-10 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div>
        <p className="text-base font-medium text-white">
          Prefer a PDF? Download the one-page resume.
        </p>
        <p className="mt-1 text-sm text-neutral-400">
          The resume below is the same content, formatted for the web.
        </p>
      </div>
      <a
        href={asset(RESUME_PDF_PATH)}
        download={RESUME_PDF_FILENAME}
        type="application/pdf"
        aria-label={`Download ${RESUME_PDF_FILENAME}`}
        className="btn-primary shrink-0 self-start sm:self-auto"
      >
        <span>Download 1-page PDF</span>
        <span aria-hidden>↓</span>
      </a>
    </motion.div>

    <ResumeDocument />
  </section>
);
