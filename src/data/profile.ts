import type { Locale } from '../i18n/ui';

export const siteLinks = {
  email: 'bhajoohamza@gmail.com',
  phone: '+49 177 6696612',
  phoneHref: 'tel:+491776696612',
  github: 'https://github.com/belhajhamza',
  githubHandle: 'github.com/belhajhamza',
  linkedin: 'https://www.linkedin.com/in/hamza-bel-haj',
  linkedinHandle: 'linkedin.com/in/hamza-bel-haj',
  portfolio: 'https://hamza-portfolio.hamzabelhaj.workers.dev',
  portfolioHandle: 'hamza-portfolio.hamzabelhaj.workers.dev',
} as const;

export const proofMetrics: Record<Locale, Array<{ value: string; label: string; detail: string }>> = {
  en: [
    {
      value: '~2 yrs',
      label: 'Enterprise HRIS',
      detail: 'Sopra HR Software (Java, Spring Boot, React)',
    },
    {
      value: '0.5–2 d',
      label: 'Ticket Turnaround',
      detail: 'Multi-client Jira triage & root-cause fixes',
    },
    {
      value: 'COBOL',
      label: 'Legacy → REST',
      detail: 'Wrapped core backends for modern web UIs',
    },
    {
      value: 'EN / FR / DE',
      label: 'C1 / C1 / B1',
      detail: 'Arabic native · Valid German work permit',
    },
  ],
  de: [
    {
      value: '~2 J.',
      label: 'Enterprise HRIS',
      detail: 'Sopra HR Software (Java, Spring Boot, React)',
    },
    {
      value: '0,5–2 T.',
      label: 'Ticket-Lösungszeit',
      detail: 'Multi-Client-Jira & Root-Cause-Analyse',
    },
    {
      value: 'COBOL',
      label: 'Legacy → REST',
      detail: 'Anbindung an moderne Web-Oberflächen',
    },
    {
      value: 'EN / FR / DE',
      label: 'C1 / C1 / B1',
      detail: 'Arabisch Muttersprache · Arbeitserlaubnis DE',
    },
  ],
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export interface CvProjectItem {
  name: string;
  period: string;
  context: string;
  description: string;
  slug?: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  workAuth: string;
  summary: string;
  experience: ExperienceItem[];
  cvProjects: CvProjectItem[];
  education: EducationItem[];
  productionSkills: Array<{ group: string; items: string[] }>;
  targetSkills: Array<{ group: string; items: string[] }>;
  languages: string;
}

export const profile: Record<Locale, ProfileData> = {
  en: {
    name: 'Hamza Belhaj',
    title: 'Full-Stack & Enterprise Integration Engineer | Java, Spring Boot, React, TypeScript',
    location: 'Erfurt, Germany (Open to Relocation / Remote)',
    workAuth: 'Valid German Residence & Work Permit — No Visa Sponsorship Required',
    summary:
      'M.Sc. Software Engineer with nearly two years of enterprise experience building web applications (Java, Spring Boot, React, Node.js, REST APIs), optimizing SQL queries, and integrating legacy COBOL systems. Experienced in multi-client production support, root-cause debugging (0.5–2 day Jira turnaround), and direct stakeholder delivery. Fluent in English (C1) and French (C1) with certified German (B1, g.a.s.t.), holding valid German work authorization.',
    experience: [
      {
        role: 'HRIS Solutions Engineer / Full-Stack Software Engineer (M.Sc. Alternance)',
        company: 'Sopra HR Software',
        location: 'Tunis, Tunisia',
        period: '04/2022 – 05/2024',
        bullets: [
          'Supported multiple enterprise clients via shared Jira ticket queues, serving as primary technical contact for a major international energy-sector client (Angola) on backlog features built with Java, Spring Boot, and React.js.',
          'Resolved multi-client production incidents and Jira tickets within 0.5–2 days through structured root-cause analysis and hands-on debugging.',
          'Built and maintained REST API integrations bridging legacy COBOL core systems with modern web application components.',
          'Partnered directly with clients and product stakeholders on requirements analysis, scheduled release-cycle delivery, and SQL query optimization.',
        ],
        tags: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'COBOL', 'SQL', 'Jira'],
      },
    ],
    cvProjects: [
      {
        name: 'LegacyBridge — COBOL/Fixed-Width to REST Modernization Gateway',
        period: 'In Build (2026–2027)',
        context: 'Portfolio Flagship',
        description:
          'Java / Spring Boot integration layer wrapping legacy fixed-width batch records behind versioned OpenAPI REST endpoints, idempotency, retry/DLQ handling, audit logs, and a React + TypeScript ops dashboard.',
        slug: 'legacybridge',
      },
      {
        name: 'AgriOps v2 — Agricultural Data & E-Commerce Platform (Master’s PFE Modernization)',
        period: '06/2024 – 10/2024 · v2 Rebuild',
        context: 'M.Sc. Thesis + Modern Rebuild',
        description:
          'Originally delivered with React.js, Node.js, and REST APIs reaching 95% automated test coverage; being rebuilt with strict TypeScript, PostgreSQL, Docker Compose, and GitHub Actions CI for public verification.',
        slug: 'agriops-v2',
      },
      {
        name: 'OpsCopilot — Guardrailed Ticket & Runbook Assistant (Spring AI + MCP)',
        period: 'Blueprint (2027)',
        context: 'Applied AI Case Study',
        description:
          'Enterprise support-ops assistant using Spring AI 2, Model Context Protocol (MCP) tools, pgvector RAG with mandatory source citations, token tracking, and automated evaluation tests.',
        slug: 'opscopilot',
      },
    ],
    education: [
      {
        degree: 'Intensive German Language Course (BAMF / MIQR — g.a.s.t. B1 Certificate)',
        institution: 'Mitteldeutsches Institut für Qualifikation und berufliche Rehabilitation',
        location: 'Erfurt, Germany',
        period: '02/2025 – 02/2026',
        note: 'Full-time relocation and language integration milestone; continuing toward B2.',
      },
      {
        degree: 'Exchange Semester in Computer Science (2 Semesters)',
        institution: 'Hochschule Schmalkalden (University of Applied Sciences)',
        location: 'Schmalkalden, Germany',
        period: '04/2024 – 03/2025',
      },
      {
        degree: 'M.Sc. in Software Engineering (Alternance Track & Graduation Project / PFE)',
        institution: 'Tek-Up College of Engineering',
        location: 'Tunis, Tunisia',
        period: '09/2021 – 11/2024',
      },
      {
        degree: 'B.Sc. in Computer Science (Information Systems)',
        institution: 'ISET Rades',
        location: 'Rades, Tunisia',
        period: '09/2018 – 06/2021',
      },
    ],
    productionSkills: [
      { group: 'Backend & APIs', items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs', 'COBOL', 'Python'] },
      { group: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
      { group: 'Data & Storage', items: ['SQL', 'MongoDB'] },
      { group: 'Workflow & Ops', items: ['Git', 'Docker', 'Jira', 'Scrum', 'UML', 'Automated Testing'] },
    ],
    targetSkills: [
      { group: 'Modern Core', items: ['Java 21 / 25 LTS', 'Spring Boot 4', 'TypeScript (strict)', 'React 19', 'Astro', 'Tailwind CSS v4'] },
      { group: 'Data & Reliability', items: ['PostgreSQL', 'pgvector', 'Flyway', 'Spring Security', 'OpenAPI', 'Outbox / DLQ'] },
      { group: 'Quality & Observability', items: ['JUnit 5', 'Testcontainers', 'Vitest / Playwright', 'GitHub Actions CI', 'OpenTelemetry'] },
      { group: 'Applied AI', items: ['Spring AI 2', 'MCP Servers', 'RAG + Citations', 'Automated Evals'] },
    ],
    languages: 'English (C1 – Fluent) · French (C1 – Fluent) · German (B1 – g.a.s.t. Certificate) · Arabic (Native)',
  },
  de: {
    name: 'Hamza Belhaj',
    title: 'Full-Stack- & Enterprise-Integration-Engineer | Java, Spring Boot, React, TypeScript',
    location: 'Erfurt, Deutschland (umzugsbereit / Remote)',
    workAuth: 'Gültige Aufenthalts- & Arbeitserlaubnis für Deutschland — kein Visum erforderlich',
    summary:
      'M.Sc. Software Engineer mit knapp zwei Jahren Enterprise-Erfahrung in der Webentwicklung (Java, Spring Boot, React, Node.js, REST-APIs), SQL-Optimierung und Integration von COBOL-Altsystemen. Versiert im Multi-Client-Support, strukturierter Root-Cause-Analyse (0,5–2 Tage Ticket-Bearbeitung) und direkter Kundenabstimmung. Fließend in Englisch (C1) und Französisch (C1), Deutsch B1 (g.a.s.t.-Zertifikat), unbeschränkt arbeitsberechtigt in Deutschland.',
    experience: [
      {
        role: 'HRIS Solutions Engineer / Full-Stack Software Engineer (M.Sc. Alternance)',
        company: 'Sopra HR Software',
        location: 'Tunis, Tunesien',
        period: '04/2022 – 05/2024',
        bullets: [
          'Betreuung mehrerer Enterprise-Kunden über gemeinsame Jira-Warteschlangen; primärer technischer Ansprechpartner für einen großen internationalen Energiekonzern (Angola) bei Backlog-Features mit Java, Spring Boot und React.js.',
          'Lösung produktiver Incidents und Jira-Tickets innerhalb von 0,5–2 Tagen durch strukturierte Root-Cause-Analyse und direktes Debugging.',
          'Aufbau und Wartung von REST-API-Integrationen zwischen COBOL-Kernsystemen und modernen Web-Komponenten.',
          'Direkte Zusammenarbeit mit Kunden und Fachbereichen bei Anforderungsanalyse, Release-Zyklen und SQL-Abfrageoptimierung.',
        ],
        tags: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'COBOL', 'SQL', 'Jira'],
      },
    ],
    cvProjects: [
      {
        name: 'LegacyBridge — COBOL/Fixed-Width-zu-REST-Integrationsgateway',
        period: 'Im Aufbau (2026–2027)',
        context: 'Portfolio-Flaggschiff',
        description:
          'Java-/Spring-Boot-Integrationsschicht zur Kapselung von Fixed-Width-Batch-Daten hinter versionierten OpenAPI-REST-Endpunkten mit Idempotenz, Retry/DLQ, Audit-Log und React-/TypeScript-Dashboard.',
        slug: 'legacybridge',
      },
      {
        name: 'AgriOps v2 — Agrardaten- & E-Commerce-Plattform (Masterarbeit-Modernisierung)',
        period: '06/2024 – 10/2024 · v2-Rebuild',
        context: 'M.Sc.-Arbeit + moderner Rebuild',
        description:
          'Ursprünglich mit React.js, Node.js und REST-APIs bei 95 % automatisierter Testabdeckung umgesetzt; aktueller Neuaufbau mit striktem TypeScript, PostgreSQL, Docker Compose und GitHub Actions CI.',
        slug: 'agriops-v2',
      },
      {
        name: 'OpsCopilot — Abgesicherter Ticket- & Runbook-Assistent (Spring AI + MCP)',
        period: 'Konzept (2027)',
        context: 'Applied-AI-Fallstudie',
        description:
          'Interner Support-Assistent auf Basis von Spring AI 2, Model Context Protocol (MCP), pgvector-RAG mit Quellenangaben, Token-Tracking und automatisierten Evaluationstests.',
        slug: 'opscopilot',
      },
    ],
    education: [
      {
        degree: 'Intensivsprachkurs Deutsch (BAMF / MIQR — g.a.s.t. B1-Zertifikat)',
        institution: 'Mitteldeutsches Institut für Qualifikation und berufliche Rehabilitation',
        location: 'Erfurt, Deutschland',
        period: '02/2025 – 02/2026',
        note: 'Bewusster Standortwechsel und Vollzeit-Sprachintegration; Weiterentwicklung Richtung B2.',
      },
      {
        degree: 'Austauschstudium Informatik (2 Semester)',
        institution: 'Hochschule Schmalkalden',
        location: 'Schmalkalden, Deutschland',
        period: '04/2024 – 03/2025',
      },
      {
        degree: 'M.Sc. Software Engineering (Alternance-Track & Abschlussarbeit / PFE)',
        institution: 'Tek-Up College of Engineering',
        location: 'Tunis, Tunesien',
        period: '09/2021 – 11/2024',
      },
      {
        degree: 'B.Sc. Informatik (Informationssysteme)',
        institution: 'ISET Rades',
        location: 'Rades, Tunesien',
        period: '09/2018 – 06/2021',
      },
    ],
    productionSkills: [
      { group: 'Backend & APIs', items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs', 'COBOL', 'Python'] },
      { group: 'Frontend', items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3'] },
      { group: 'Datenbanken', items: ['SQL', 'MongoDB'] },
      { group: 'Methodik & Tools', items: ['Git', 'Docker', 'Jira', 'Scrum', 'UML', 'Automatisiertes Testen'] },
    ],
    targetSkills: [
      { group: 'Moderner Kern', items: ['Java 21 / 25 LTS', 'Spring Boot 4', 'TypeScript (strict)', 'React 19', 'Astro', 'Tailwind CSS v4'] },
      { group: 'Daten & Verlässlichkeit', items: ['PostgreSQL', 'pgvector', 'Flyway', 'Spring Security', 'OpenAPI', 'Outbox / DLQ'] },
      { group: 'Qualität & Observability', items: ['JUnit 5', 'Testcontainers', 'Vitest / Playwright', 'GitHub Actions CI', 'OpenTelemetry'] },
      { group: 'Applied AI', items: ['Spring AI 2', 'MCP-Server', 'RAG + Quellen', 'Automatisierte Evals'] },
    ],
    languages: 'Englisch (C1 – fließend) · Französisch (C1 – fließend) · Deutsch (B1 – g.a.s.t.-Zertifikat) · Arabisch (Muttersprache)',
  },
};
