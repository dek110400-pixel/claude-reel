/**
 * COPY — every word that appears on screen.
 * Captions: an array of lines (max 6 words per line).
 * Wrap a word in *asterisks* to set it in terracotta italic.
 */

export const copy = {
  hook: {
    first: "You have 47 tabs open.",
    second: "Let's fix that.",
  },
  chat: {
    prompt: "Plan our product launch",
    replyIntro: "Here's your launch plan:",
    replyCard: "Launch countdown",
    caption: ["It starts", "with a *chat.*"],
  },
  artifact: {
    title: "Launch countdown",
    tag: "Artifact",
    units: ["days", "hrs", "min", "sec"],
    minus: "− 1 day",
    plus: "+ 1 day",
    caption: ["Then it *builds*", "the thing."],
  },
  docs: {
    docTitle: "Launch brief",
    checklist: ["Lock the date", "Brief the team", "Ship the page"],
    slides: ["Why now", "The plan", "Timeline", "Next steps"],
    caption: ["Docs.", "*Decks.*"],
  },
  sheets: {
    kpis: [
      { label: "Sign-ups", value: 1600 },
      { label: "Pre-orders", value: 342 },
      { label: "Press hits", value: 18 },
    ],
    caption: ["Sheets.", "*Dashboards.*"],
  },
  research: {
    query: "What makes a launch work?",
    lines: ["Great launches start early,", "tell one clear story,", "and follow up fast."],
    caption: ["Researches the web.", "*Cites* it."],
  },
  connectors: {
    hub: "Claude",
    apps: ["Mail", "Calendar", "Files", "Docs"],
    caption: ["Plugs into", "your *apps.*"],
  },
  memory: {
    projects: ["Product launch", "Q3 planning", "Hiring"],
    note: "Prefers short answers",
    caption: ["Remembers", "how you *work.*"],
  },
  agent: {
    tasks: ["Fill the sign-up form", "Book the venue", "Draft the press note", "Send the invites"],
    caption: ["Keeps working", "while you *sleep.*"],
  },
  voice: {
    caption: ["Or just", "*talk* to it."],
  },
  outro: {
    wordmark: "Claude",
    tagline: ["Think it.", "Make it."],
    url: "claude.ai",
  },
} as const;
