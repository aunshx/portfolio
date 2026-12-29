/**
 * The /work index, in order. Featured studies get a full-width row with the
 * problem and the call that shaped it; the rest are listed under More work.
 * `shot` names the product screenshot to show, from the study's own images.
 * Slugs must match content/case-studies.ts.
 */
export const FEATURED_STUDIES = [
  {
    slug: "scout",
    headline: "Letting AI write the email without letting it hit send",
    problem: "Finding and emailing strangers takes hours. Handing it all to an agent risks a bad email with your name on it.",
    decision: "People and their drafted emails arrive in one review, and nothing goes out until someone approves it.",
    shot: "app-review",
  },
  {
    slug: "fred",
    headline: "Making an AI agent show its work",
    problem: "An answer about where to build a plant is no use if the planner can't check the numbers.",
    decision: "Every step streams onto the screen as it runs, and each figure points back to the step that made it.",
    shot: "app-map-workspace",
  },
  {
    slug: "reaktr",
    headline: "A lab's cost model you can send as a link",
    problem: "The cost of cultivated meat swings on a few dozen inputs, and the results need to be compared and passed on.",
    decision: "The whole setup lives in the link, so a colleague opens the exact same analysis.",
    shot: "dash",
  },
] as const;

export const MORE_STUDIES = ["portfolio", "frredss", "resview"] as const;
