// Targeted first-screen and SERP-copy pass driven by the December 19 GSC/Bing
// analysis (research/gsc-search-analysis-2026-12-19.md). Applied last so these
// answer-first rewrites win over earlier review layers without editing each one.
//
// Evidence boundary: these are copy changes only. No ranking or CTR lift is
// claimed. Every page keeps its source, checked date and caution language; the
// server-status intro must retain "not a published server maintenance duration"
// (asserted by scripts/search-support.test.mjs).

export const ctrReviewDate = "2026-12-21";

const ctrReviews = {
  "aniimo-reddit": {
    title: "Aniimo Reddit: r/Aniimo Community & Player Q&A",
    description: "Open r/Aniimo, the Aniimo player community, for Season 2 Egg Heist, Quick Twine and creature questions. Community posts are research leads, not official rules; verify against dated notices.",
    intro: "Looking for the Aniimo Reddit community? r/Aniimo is the player subreddit linked below; Aniimo.games is a separate independent guide, not the subreddit. Search the community for a creature, platform or exact error, then confirm any mechanic or event window against a dated official notice. Community links were reviewed December 3 and remain navigation leads, not confirmed incident reports.",
    checked: ctrReviewDate,
    // Keep both dated thread links (asserted by search-support.test.mjs) but put
    // the community home first and label it as the direct answer.
    quickLinks: [
      ["Open r/Aniimo (player community)", "https://www.reddit.com/r/Aniimo/"],
      ["Weekly Q&A · Dec 2", "https://www.reddit.com/r/Aniimo/comments/1ybchkl/megathread_raniimo_weekly_qa_december_02_2026/"],
      ["December recruitment", "https://www.reddit.com/r/Aniimo/comments/1ybchk8/megathread_monthly_community_recruitment_december/"],
    ],
  },
  "aniimo-system-requirements": {
    title: "Aniimo System Requirements: PC, Android & iPhone Specs",
    description: "Official Aniimo minimums: PC 8GB RAM, GTX 970 / RX 5600 and 40GB; iPhone 11 with iOS 16 and 18GB; Android Snapdragon 855 / Dimensity 1000. Checklist and verification limits inside.",
    intro: "Official minimums: PC needs 8GB RAM, a GTX 970 or RX 5600 and 40GB; iOS needs an iPhone 11 on iOS 16 with 18GB; Android needs a Snapdragon 855 or Dimensity 1000. These are the published configuration-chart figures (reviewed December 1, 2026), not measured frame-rate guarantees — compare your exact device below before downloading.",
    checked: ctrReviewDate,
  },
  "aniimo-server-status": {
    title: "Aniimo Server Status: Is It Down? Official Check & Login Help",
    description: "Is Aniimo down? Check dated official notices and this server-status watchlist before treating a failed login or a mode timer as an outage. This site has no live server telemetry.",
    // The exact phrase "not a published server maintenance duration" is a test
    // invariant and must stay in this intro.
    intro: "Is Aniimo down right now? This site has no live server telemetry. Check the dated official notices and the December 18 known-issues page first; a failed login or a mode timer alone is not evidence of a global outage. The December 18 page lists five open issues, including a small number of Android devices stuck on the loading screen — a device-compatibility case, not a confirmed server outage. Season transition and Egg Heist closing times below are activity deadlines, not a published server maintenance duration.",
    checked: ctrReviewDate,
  },
};

export function applySearchCtrReview(topic) {
  const changes = ctrReviews[topic.slug];
  if (!changes) return;
  Object.assign(topic, changes);
}
