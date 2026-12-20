"use client";

import { type FC } from "react";
import { type ResumeJob } from "@/types/resume-types";
import { renderResumeText } from "./rich-text";

export const SectionTitle: FC<{ children: string }> = ({ children }) => (
  <h2 className="border-b border-neutral-300 pb-1 text-[11px] font-bold uppercase leading-tight tracking-[0.04em] text-neutral-900 sm:text-xs lg:text-[13px]">
    {children}
  </h2>
);

export const BulletList: FC<{ items: string[] }> = ({ items }) => (
  <ul className="mt-2 space-y-1">
    {items.map((item, index) => (
      <li key={index} className="flex gap-2 text-neutral-800">
        <span aria-hidden className="w-3 shrink-0 text-neutral-500">
          •
        </span>
        <span className="leading-[1.45]">{renderResumeText(item)}</span>
      </li>
    ))}
  </ul>
);

export const JobBlock: FC<{ job: ResumeJob }> = ({ job }) => (
  <div>
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <h3 className="text-[15px] font-bold leading-snug text-neutral-950 sm:text-base lg:text-[17px]">
        {job.company} — {job.location}
      </h3>
      <p className="text-xs font-bold text-neutral-800 sm:text-right sm:text-sm lg:text-[15px]">
        {job.title}{" "}
        <span className="whitespace-nowrap font-normal text-neutral-600">
          | {job.dates}
        </span>
      </p>
    </div>
    {job.context && (
      <p className="mt-0.5 text-[11px] italic leading-snug text-neutral-600 sm:text-xs">
        {job.context}
      </p>
    )}
    <BulletList items={job.bullets} />
  </div>
);
