/**
 * The /work index, in order. Featured studies get a full-width row with the
 * problem and the call that shaped it; the rest are listed under More work.
 * `shot` names the product screenshot to show, from the study's own images.
 * Slugs must match content/case-studies.ts.
 */
export const FEATURED_STUDIES = [
  {
    slug: "scout",
    headline: "Your AI chief of staff for outreach",
    problem: "Finding and emailing strangers takes hours. Handing it all to an agent risks a bad email with your name on it.",
    decision: "People and their drafted emails arrive in one review. By default, nothing goes out until someone approves it.",
    shot: "hero",
  },
  {
    slug: "fred",
    headline: "The AI analyst that shows its math",
    problem: "An answer about where to build a plant is no use if the planner can't check the numbers.",
    decision: "Every step streams onto the screen as it runs, and each figure points back to the step that made it.",
    shot: "app-map-workspace",
  },
  {
    slug: "reaktr",
    headline: "Mission control for cultivated meat",
    problem: "The cost of cultivated meat swings on a few dozen inputs, and the results need to be compared and passed on.",
    decision: "The whole setup lives in the link, so a colleague opens the exact same analysis.",
    shot: "hero",
  },
] as const;

export const MORE_STUDIES = ["portfolio", "frredss", "resview"] as const;
