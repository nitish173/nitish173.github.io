import { Fragment, type ReactNode } from "react";

const TOKEN_PATTERN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
const LINK_PATTERN = /^\[([^\]]+)\]\(([^)]+)\)$/;

// Renders the light markdown used in resume-constants.ts without
// dangerouslySetInnerHTML: **bold** and [label](url).
export const renderResumeText = (text: string): ReactNode[] =>
  text
    .split(TOKEN_PATTERN)
    .filter((part) => part.length > 0)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-neutral-950">
            {renderResumeText(part.slice(2, -2))}
          </strong>
        );
      }

      const link = part.match(LINK_PATTERN);
      if (link) {
        const [, label, href] = link;
        const external = /^https?:\/\//.test(href);

        return (
          <a
            key={index}
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="underline decoration-neutral-400 underline-offset-2 transition-colors hover:text-neutral-950"
          >
            {label}
          </a>
        );
      }

      return <Fragment key={index}>{part}</Fragment>;
    });
