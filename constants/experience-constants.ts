import { type Experience } from "@/types/portfolio-types";

// Organisations only — no job titles or levels.
export const EXPERIENCES: Experience[] = [
  {
    company: "FalconX · Bangalore",
    date: "2021 - Present",
    contents: [
      "Led frontend architecture for FalconX 360, an institutional trading and post-trade platform for orders, allocations, settlements and reporting — taking it from an empty repository to a live product while setting technical direction and owning stack and delivery decisions.",
      "Guided the platform through several major rewrites and technical trade-offs without interrupting live trading; built shared data, authentication and design-system layers and standards adopted across product teams.",
      "Led frontend platform modernization: monorepo setup, npm to pnpm migration for version pinning and supply-chain security, and Webpack to Rspack.",
      "Built the credit platform UI from the ground up and led its re-architecture for the next platform generation.",
      "Led the subaccount pooling migration from one subaccount per customer to multiple subaccounts, migrating customer data and balances across credit, trading and derivatives wallets; designed credit pool models for lending and collateral structures while owning backend, UI and delivery across credit, trading, derivatives and platform teams.",
      "Owned and shipped the credit cashflow system end to end, tracking every transaction across credit wallets including custody interactions, coordinating with transfer-network and internal funds-transfer teams; drove segregation of a dedicated credit vault and customer data migration.",
      "Added exchange integrations such as Bybit into credit borrowing and support for structured and custom loan products, working across the Python/AWS backend on service architecture and APIs.",
      "Drove observability for credit flows with metrics, traces and alerts, improving visibility into production behaviour and reliability.",
      "Introduced Retool into engineering workflows, cutting internal application delivery from weeks to days.",
      "Served as a Security Champion, coordinating fixes and remediation with the security team.",
    ],
  },
  {
    company: "ClearTax · Bangalore",
    date: "2017 - 2021",
    contents: [
      "Led the UI platform team, owning shared services and technical outcomes across ClearTax verticals; guided architecture decisions and drove developer experience, code quality, performance, security, hiring and engineering standards.",
      "Led technical direction for ClearTax Pro, the consumer mobile app, owning architecture, implementation and outcomes; the app reached 4.4 stars on the Play Store.",
      "Designed and architected GST Desktop while leading a cross-functional team; owned the technical roadmap and OKRs and delivered 25k filings after launch.",
      "Architected and implemented the first GST Reconciliation product UI, now used by more than 1,000 enterprises.",
      "Built workflow automation for invoice uploads and return filing with metrics, benchmarking, monitoring and alerts; the workflows contributed 30% of overall filing traffic.",
      "Independently built and scaled ClearTax Assistant, an automation tool for tax filing, to 35k active users.",
      "Set org-wide frontend direction across design systems, SSO, performance, security, hiring and code quality; mentored engineers across teams.",
    ],
  },
  {
    company: "Bang The Table · India",
    date: "Jun 2016 - Oct 2017",
    contents: [
      "Migrated the legacy codebase for Places, a community engagement product.",
      "Rebuilt the EngagementHQ UI and theme with vanilla JavaScript and React, integrating it into the Ruby on Rails application.",
      "Built a reporting tool with visualizations and power filters, contributing to the internal state management framework.",
    ],
  },
];
