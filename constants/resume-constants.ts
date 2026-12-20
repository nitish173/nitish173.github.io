import { type ResumeData } from "@/types/resume-types";

export const RESUME_PDF_PATH = "/resume/Nitish_Kumar_Resume_OnePage.pdf";
export const RESUME_PDF_FILENAME = "Nitish_Kumar_Resume_OnePage.pdf";

// Mirrors Nitish_Kumar_Resume_OnePage.html. Keep this and the PDF in sync when
// the resume changes; bold/links inside strings use light markdown syntax.
export const RESUME: ResumeData = {
  name: "Nitish Kumar",
  role: "Senior Software Engineer",
  contactRows: [
    [
      { label: "Bangalore, India" },
      { label: "+91 82964 41659" },
      { label: "nitish17312@gmail.com", href: "mailto:nitish17312@gmail.com" },
    ],
    [
      { label: "kumarnitish.com", href: "https://kumarnitish.com" },
      {
        label: "linkedin.com/in/nitish173",
        href: "https://www.linkedin.com/in/nitish173/",
      },
      { label: "github.com/nitish173", href: "https://github.com/nitish173" },
    ],
  ],
  summary:
    "Senior Software Engineer with 10+ years of experience setting technical direction and owning architecture and delivery for fintech platforms across trading, post-trade, credit/lending, and tax. Deep UI architecture and full-stack range across web, mobile, desktop, and backend (React, TypeScript, Python, AWS). **Leads cross-team initiatives and guides high-stakes technical decisions**, takes products from an empty repository to production, re-architects live systems without disrupting customers, and raises standards across teams. Hands-on with independent RAG and evaluation projects.",
  skillGroups: [
    {
      label: "Languages, Backend & Cloud",
      items:
        "TypeScript, JavaScript, Python, Node.js, AWS, API design, service architecture, Nginx, CI/CD",
    },
    {
      label: "Frontend, Mobile & UI Architecture",
      items:
        "React, React Native, Next.js, Electron, UI architecture, design systems, performance, monorepo, pnpm, Webpack, Rspack",
    },
    {
      label: "Observability & AI",
      items:
        "Metrics, traces, alerts, monitoring, benchmarking, production reliability; RAG, retrieval, evaluations, prompt engineering, agent workflows",
    },
    {
      label: "Leadership",
      items:
        "Technical strategy, architecture decisions, cross-team leadership, system design, mentoring, hiring, developer experience, security and compliance",
    },
  ],
  experience: [
    {
      company: "FalconX",
      location: "Bangalore, India",
      title: "Senior Software Engineer",
      dates: "2021 – Present",
      context: "Institutional trading, post-trade, and credit platform",
      bullets: [
        "Led frontend architecture for **[FalconX 360](https://www.falconx.io/falconx-360)**, an institutional trading and post-trade platform for orders, allocations, settlements, and reporting, taking it from an empty repository to a live product while setting technical direction and owning stack and delivery decisions.",
        "Guided the platform through major rewrites and technical trade-offs without interrupting live trading; built shared data, authentication, and design-system layers and standards adopted across product teams.",
        "Led **frontend platform modernization**: monorepo setup, npm to pnpm migration for version pinning and supply-chain security, and Webpack to Rspack.",
        "Built the **credit platform UI** from the ground up and led its re-architecture for the next platform generation.",
        "Led the **subaccount pooling migration** from one subaccount per customer to multiple subaccounts, migrating customer data and balances across credit, trading, and derivatives wallets; designed **credit pool models** for lending and collateral structures while owning backend, UI, and delivery across credit, trading, derivatives, and platform teams.",
        "Owned the **credit cashflow system** end to end, tracking every credit-wallet transaction including custody and coordinating with transfer-network and internal funds-transfer teams; drove **dedicated credit vault** segregation and customer data migration.",
        "Added exchange integrations such as **Bybit** and structured/custom loan support across Python/AWS backend APIs; drove observability with metrics, traces, and alerts; introduced Retool, cutting internal app delivery from weeks to days; served as **Security Champion**.",
      ],
    },
    {
      company: "ClearTax",
      location: "Bangalore, India",
      title: "Software Engineer III",
      dates: "2017 – 2021",
      bullets: [
        "Led the UI platform team and set **org-wide frontend direction** across ClearTax verticals—architecture decisions, design systems, SSO, performance, security, hiring, code quality, and developer experience; mentored engineers across teams.",
        "Led technical direction and delivery for **[ClearTax Pro](https://play.google.com/store/apps/details?id=in.cleartax.pro&hl=en_IN&pli=1)** (React Native mobile app); 4.4 stars on the Play Store.",
        "Designed and architected **[GST Desktop](https://cleartax.in/gst)** (Electron) with a cross-functional team; owned roadmap/OKRs and delivered 25k filings.",
        "Architected and implemented the first **[GST Reconciliation](https://cleartax.in/)** product UI, now used by more than 1,000 enterprises.",
        "Built workflow automation for invoice uploads and return filing with metrics and alerts; contributed 30% of overall filing traffic.",
        "Independently built and scaled **ClearTax Assistant**, a tax-filing automation tool, to 35k active users.",
      ],
    },
    {
      company: "Bang The Table",
      location: "India",
      title: "Web Developer",
      dates: "Jun 2016 – Oct 2017",
      bullets: [
        "Rebuilt the **EngagementHQ** UI and theme with vanilla JavaScript and React on Ruby on Rails; migrated the legacy **Places** codebase and built a reporting tool with visualizations and filters.",
      ],
    },
  ],
  projects: [
    {
      title: "Credit Analyst Agent — independent RAG project",
      bullets: [
        "Built an independent Retrieval-Augmented Generation (RAG) analyst agent that answers questions about product behavior, open issues, and support tickets for a credit-team workflow.",
        "Implemented document chunking, retrieval, prompt assembly, and a lightweight evaluation loop; used failure analysis to iterate on retrieval quality and answer grounding.",
      ],
    },
  ],
  education: {
    school: "Birla Institute of Technology, Ranchi",
    degree: "B.E. (Information Technology)",
    dates: "Jul 2012 – Apr 2016",
    activities:
      "Activities: ACM, Arduino coding contests, freelance web development (beginyourstartup.com).",
  },
  volunteer: "Make A Difference (MAD) | Youth For Seva",
};
