/**
 * PUBLIC WEBSITE — see the note in content/site.ts before adding anything here.
 *
 * REQUIREMENT 3: Contact Information (team, client, instructors).
 *
 * The "Email the Team" button everywhere on this site is generated from the
 * `email` fields below, so keep them accurate and you never have to touch a
 * mailto: link by hand.
 *
 * Before publishing a client or consultant's contact details, confirm they are
 * comfortable having them on a public page. If not, list a role and name only,
 * or route contact through the Client Manager.
 */

/** Add to this union if your team invents a role. Typos will fail the build. */
export type Role =
  | "Software Engineer"
  | "Software Engineer, Tech Lead"
  | "Project Manager"
  | "Tech Lead"
  | "Design Lead"
  | "Web Master"
  | "QA Lead"
  | "Developer";

export type TeamMember = {
  name: string;
  role: Role;
  /** Secondary hats this person wears, if any. */
  alsoRole?: readonly Role[];
  /** What this person is primarily accountable for. 2–4 short bullets. */
  responsibilities: readonly string[];
  email: string;
  github?: string;
};

export type Contact = {
  name: string;
  title: string;
  organization: string;
  /** Omit if the person prefers not to publish an address. */
  email?: string;
  note?: string;
};

/**
 * Every member is a coder. The role marks where each person's extra
 * responsibility sits — client contact, scheduling, architecture, and so on.
 */
export const members: readonly TeamMember[] = [
  {
    name: "Sarathy Selvam",
    role: "Software Engineer, Tech Lead",
    responsibilities: [
      "Coordinates development and branch management",
      "Owns infrastructure and the CI/CD and release pipeline",
      "Writes core application code",
    ],
    email: "sarathy@unc.edu",
    github: "https://github.com/SarathyS101",
  },
  {
    name: "Avi Patel",
    role: "Software Engineer",
    responsibilities: [
      "Acts as project lead and TPM, keeping deadlines on track",
      "Schedules client meetings and team development sessions",
      "Writes application code",
    ],
    email: "avipatel@unc.edu",
    github: "https://github.com/avi-npatel",
  },
  {
    name: "Lakshin Ganesha",
    role: "Software Engineer",
    responsibilities: [
      "Plans sprint meetings and keeps agendas clean",
      "Acts as TPM and developer, pushing deadlines",
      "Builds the frontend UI",
    ],
    email: "lganesha@unc.edu",
    github: "https://github.com/LakshinG",
  },
  {
    name: "Sushant Potu",
    role: "Software Engineer",
    alsoRole: ["QA Lead"],
    responsibilities: [
      "Main contact with the course mentor, turning feedback into tasks",
      "Writes the specification, design, test and hand-off documents",
      "Owns QA and the packaging and install path",
    ],
    email: "psushant@unc.edu",
    github: "https://github.com/SushantPotu",
  },
];

export const client: Contact = {
  name: "Haosheng Shi",
  title: "Client & Optical Researcher",
  organization: "LieOptics & UNC Department of Computer Science",
  email: "haosheng@cs.unc.edu",
};

export const instructorsSection = {
  title: "Instructors",
  caption: "Instructor contact information",
} as const;

export const instructors: readonly Contact[] = [
  {
    name: "Paul Stotts",
    title: "Instructor, COMP 523",
    organization: "UNC Department of Computer Science",
    email: "stotts@cs.unc.edu",
  },
  {
    name: "Louie Lu",
    title: "Teaching Assistant",
    organization: "UNC Department of Computer Science",
    email: "louielu@cs.unc.edu",
  },
];
