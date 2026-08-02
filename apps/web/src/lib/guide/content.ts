/**
 * In-app user guide content.
 *
 * Structure: job-to-be-done titles · purpose → doHere → doneWhen → next.
 * Sample project = preloaded demo data so creators can walk the loop without connecting YouTube.
 */

export interface GuideTerm {
  term: string;
  meaning: string;
}

export interface PageGuide {
  title: string;
  purpose: string;
  doHere: string[];
  doneWhen: string;
  next: { label: string; to: string };
  terms?: GuideTerm[];
}

export interface MinuteStep {
  minutes: string;
  title: string;
  why: string;
  to: string;
  checklist: string[];
}

/** Quick tour timed path — value first, aligned to live UI labels */
export const QUICK_PATH: MinuteStep[] = [
  {
    minutes: "0:00",
    title: "See why Loovi exists",
    why: "It’s a closed loop — not a one-click generator. Know the five jobs before you dive in.",
    to: "/home",
    checklist: [
      "Skim the journey map above — Set up → Make → Package → Viewer test → Results → Memory.",
      "On Home, open the sample project card.",
      "Press ? anytime for page Help.",
    ],
  },
  {
    minutes: "0:40",
    title: "Set a bet on the sample channel",
    why: "Look + Shape + a primary metric — the bar Results will judge later.",
    to: "/intake",
    checklist: [
      "Read channel (loads the demo channel) and confirm the suggested Look.",
      "Write one idea sentence and pick Shape (Mystery-first is recommended).",
      "Set prediction + primary metric (e.g. 30s retention).",
      "Glance at diagnosis — skip depth on the first pass.",
    ],
  },
  {
    minutes: "1:10",
    title: "Make the cut",
    why: "Most creative time lives here: Brief → Scenes → Assets → Final cut.",
    to: "/workspace",
    checklist: [
      "Brief — check promise, hook, Shape, and Look voice.",
      "Scenes — pick one weak beat; approve or edit.",
      "Glance at Assets and Final cut.",
      "Open AI details only if you want prompt / model / cost receipts.",
    ],
  },
  {
    minutes: "1:35",
    title: "Package for the click",
    why: "Title + thumbnail together decide whether anyone watches.",
    to: "/packaging",
    checklist: [
      "Pick one package (recommended is on the left).",
      "Toggle Home feed / Phone in the preview.",
      "Open A/B after publish — plan now; winner shows later on Results.",
    ],
  },
  {
    minutes: "2:00",
    title: "Find what loses viewers",
    why: "Qualitative: Capture → Interview → Fixes before you trust the scoreboard.",
    to: "/insight",
    checklist: [
      "On Capture, load the sample session (fastest for the tour).",
      "Interview — approve or skip drafted questions.",
      "Fixes — start at confusion/drop-offs; approve or skip.",
    ],
  },
  {
    minutes: "2:30",
    title: "Prove it and compound",
    why: "Quantitative: score → performance → loop delivered → next move → memory.",
    to: "/analytics",
    checklist: [
      "Read Score — did you clear the bar?",
      "Scan How this video performed, then What this loop delivered.",
      "Take the top next move; peek Save learnings / Channel memory.",
    ],
  },
];

export const PAGE_GUIDES: Record<string, PageGuide> = {
  "/": {
    title: "Why Loovi — the front door",
    purpose:
      "Marketing landing. Understand the full loop (make → package → test → learn) and jump into the sample project or the 2–3 min tour.",
    doHere: [
      "Read the headline — what Loovi does for your channel.",
      "Try Loovi (opens Home with a handoff banner).",
      "Or take the Quick tour for a guided walkthrough.",
    ],
    doneWhen: "You’ve opened the demo or the tour.",
    next: { label: "Open the sample project", to: "/home" },
  },
  "/home": {
    title: "Home — pick a video to continue",
    purpose:
      "Your list of video projects. Each card shows progress inside the five jobs (sidebar) and fine status on the nine-stage rail.",
    doHere: [
      "Continue the project you’re making.",
      "Start a new project from your channel.",
      "Take the quick tour if this is your first visit.",
    ],
    doneWhen: "You’ve opened the video you want to work on.",
    next: { label: "Continue this project", to: "/workspace" },
    terms: [
      {
        term: "Five jobs",
        meaning:
          "Sidebar: Set up, Make video, Titles & thumbs, Viewer test, Results. Where you actually work.",
      },
      {
        term: "Nine stages",
        meaning:
          "Top loop rail: fine-grained status inside those jobs (e.g. Brief, Scenes, Packaging).",
      },
    ],
  },
  "/intake": {
    title: "Set up this video against your channel",
    purpose:
      "Bind the project to how your channel performs, confirm Look, pick Shape, and lock the success bar Results will use later.",
    doHere: [
      "Read the channel — then confirm or adjust the suggested Look.",
      "Describe this video in one sentence and pick a Shape (recommended first).",
      "Write a prediction and a primary metric (your benchmark).",
      "Review Loovi’s diagnosis before drafting the brief.",
    ],
    doneWhen:
      "Channel Look is confirmed, idea + Shape + prediction + metric are filled, and you’ve scanned the diagnosis.",
    next: { label: "Go to Make video", to: "/workspace" },
    terms: [
      {
        term: "Look",
        meaning:
          "Channel-level style: visual, voice, and do-nots. Confirmed in Set up; edited in Channel memory. Not a theme.",
      },
      {
        term: "Shape",
        meaning:
          "This video’s structure: opening angle, length band, and tone. Chosen in Set up; lives on the Brief.",
      },
      {
        term: "Prediction",
        meaning: "What you expect to happen (e.g. mystery hooks hold viewers past 30s).",
      },
      {
        term: "Primary metric",
        meaning: "The single number you’ll judge this video by under Results.",
      },
    ],
  },
  "/workspace": {
    title: "Build and approve the creative plan",
    purpose:
      "Turn your set-up into a brief, scenes, assets, and a locked final cut. Edits here flow into titles, thumbs, and the viewer test.",
    doHere: [
      "Approve or rewrite the brief (promise + hook).",
      "Reorder or edit scenes; keep the hook under ~3s if retention is the bet.",
      "Check Assets — pick a generation strategy if cost matters.",
      "Lock Final cut when the timeline is ready to package.",
      "Open AI details on a scene only when you need prompt / model / cost.",
    ],
    doneWhen: "Brief and scenes feel channel-true; final cut is ready to package.",
    next: { label: "Go to Titles & thumbs", to: "/packaging" },
    terms: [
      {
        term: "Shape",
        meaning:
          "This video’s opening angle and length on the Brief (e.g. Mystery-first · 60–90s).",
      },
      {
        term: "Scenes",
        meaning:
          "Ordered beats with what we see, what we hear, and duration — source of truth for generation.",
      },
      {
        term: "AI details",
        meaning: "Prompt version, model, eval, cost, and lineage for an AI run — optional receipts.",
      },
    ],
  },
  "/packaging": {
    title: "Make the video worth clicking",
    purpose:
      "One decision: which title-and-thumbnail package goes live. Preview it as a viewer meets it; the runner-up becomes your A/B after publish.",
    doHere: [
      "Pick one of three packages — the recommended one is on the left.",
      "Check the preview on both home feed and phone.",
      "Fine-tune title or thumbnail one at a time if you want a custom mix — Reset returns to recommended.",
      "Skim A/B after publish — your pick vs challenger; the full outcome lands on Results.",
    ],
    doneWhen: "One package is selected and the preview looks like your channel.",
    next: { label: "Go to Viewer test", to: "/insight" },
    terms: [
      {
        term: "Package",
        meaning:
          "A title bound to a thumbnail. Viewers see them together, so Loovi asks you to choose them together.",
      },
      {
        term: "Custom mix",
        meaning:
          "A title and thumbnail that don’t match a preset package. The preview still judges them as one card.",
      },
      {
        term: "A/B after publish",
        meaning:
          "Scheduled plan on this page: your pick vs the runner-up. Winner / same / inconclusive appears on Results.",
      },
      {
        term: "Decision rule",
        meaning:
          "When the challenger wins — e.g. +1pp CTR with AVD still holding after enough impressions.",
      },
    ],
  },
  "/insight": {
    title: "Catch what loses viewers — then fix it",
    purpose:
      "Viewer evidence in three steps: Capture → Interview → Fixes. Finds where and why people struggle — Results scores how the publish lands.",
    doHere: [
      "Capture — approve the session, start live capture, or load the sample session.",
      "Interview — approve or skip questions drafted from this session’s clusters.",
      "Fixes — triage problems top-down; approve scene edits worth shipping.",
      "When you’re clear, apply edits and open Results.",
    ],
    doneWhen:
      "Capture is done, interview questions are decided, and every problem is approved or skipped.",
    next: { label: "Go to Results", to: "/analytics" },
    terms: [
      {
        term: "Viewer evidence",
        meaning:
          "Quotes, interviews, and drop/confusion moments from a reaction session — basis for scene fixes.",
      },
      {
        term: "Live capture",
        meaning:
          "A session where invited viewers watch while Loovi records retention, drops, replays, and comments.",
      },
      {
        term: "Sample session",
        meaning:
          "Pre-filled demo capture so you can walk Interview and Fixes without waiting on a live room.",
      },
      {
        term: "Problem",
        meaning:
          "A ranked moment (confusion, drop, replay, delight) with evidence and usually one recommended scene fix.",
      },
    ],
  },
  "/insight/live": {
    title: "Capture a live reaction session",
    purpose:
      "Watch retention and the event stream while the session runs — then close into Interview.",
    doHere: [
      "Watch joins, drops, replays, and comments as they arrive.",
      "Pause or scrub if you need to inspect a moment.",
      "Close the session to open Interview on Viewer test.",
    ],
    doneWhen: "You’ve closed the live room and landed on Interview with capture marked done.",
    next: { label: "Back to Viewer test", to: "/insight" },
  },
  "/analytics": {
    title: "See how you scored — and what to compound next",
    purpose:
      "Read Results top to bottom: Score → How this video performed → What this loop delivered → metrics → What to do next. Then save learnings into Channel memory.",
    doHere: [
      "Read Score — did you clear the bar on your primary metric?",
      "Scan How this video performed (views, watch time, findings).",
      "See What this loop delivered — packaging A/B outcome, fixes shipped, lift vs baseline.",
      "Take the top next move; open Save learnings or Channel memory to compound.",
    ],
    doneWhen:
      "You know how the upload did, what the loop delivered, and which experiment to run next.",
    next: { label: "Start next project", to: "/intake" },
    terms: [
      {
        term: "Score",
        meaning: "Whether you cleared the primary-metric bar you locked at Set up.",
      },
      {
        term: "How this video performed",
        meaning:
          "Channel health for this upload vs recent shorts — separate from what the loop delivered.",
      },
      {
        term: "What this loop delivered",
        meaning:
          "Packaging test, scene fixes you shipped, and score vs baseline — the work of this experiment.",
      },
      {
        term: "Primary metric",
        meaning: "The single number you locked at Set up — the bar Results judges first.",
      },
      {
        term: "Learning update",
        meaning:
          "A typed memory entry with confidence and decay, reused when you set up the next video.",
      },
    ],
  },
  "/memory": {
    title: "See what Loovi remembers about the channel",
    purpose:
      "Home of the channel Look, plus the long-term ledger of approved rules — provenance, confidence, and decay keep it honest.",
    doHere: [
      "Review the active Look (visual, voice, do-nots).",
      "Filter learnings by channel / audience / creative / operational.",
      "Check confidence and supporting artifacts.",
      "Plan which rules should pre-fill your next set-up.",
    ],
    doneWhen: "You know what Look and which rules carry into the next video.",
    next: { label: "Start the next project", to: "/intake" },
    terms: [
      {
        term: "Look",
        meaning:
          "The reusable channel profile. Edit it here when Results prove a lasting change — not on every video.",
      },
    ],
  },
  "/settings": {
    title: "Tune how Loovi runs",
    purpose: "Integrations, model routing, and keyboard shortcuts — power tools, not the first stop.",
    doHere: [
      "Connect YouTube / Drive / Slack when available.",
      "Review model routing only if you care about cost/quality slots.",
      "Learn ⌘K (jump) and ? for Help.",
    ],
    doneWhen: "Defaults match how you want to work.",
    next: { label: "Back to Home", to: "/home" },
  },
  "/guide": {
    title: "Quick tour — 2–3 minutes",
    purpose:
      "Walk the sample project once: see the loop, Look vs Shape, then the five jobs with visuals — before using your own channel.",
    doHere: [
      "Read the journey map and Look vs Shape.",
      "Follow the timed checklist — each block opens the right screen.",
      "When done, start a real project from your channel.",
    ],
    doneWhen: "You’ve walked Set up → Make video → Titles & thumbs → Viewer test → Results once.",
    next: { label: "Begin at Home", to: "/home" },
  },
};

export function guideForPath(pathname: string): PageGuide {
  if (PAGE_GUIDES[pathname]) return PAGE_GUIDES[pathname];
  const match = Object.keys(PAGE_GUIDES)
    .filter((k) => k !== "/" && pathname.startsWith(k))
    .sort((a, b) => b.length - a.length)[0];
  return PAGE_GUIDES[match ?? "/home"];
}

export const GLOSSARY: GuideTerm[] = [
  {
    term: "Sample project",
    meaning:
      "A preloaded Loovi project so you can try the loop without connecting YouTube. Your projects use your own channel name.",
  },
  {
    term: "Home",
    meaning:
      "Your project list at /home. Use ← Home, the Home sidebar item, or the Loovi logo to return anytime. The marketing landing is `/`.",
  },
  {
    term: "Look",
    meaning:
      "Channel-level style (visual, voice, do-nots). Suggested after reading the channel, confirmed in Set up, edited in Channel memory.",
  },
  {
    term: "Shape",
    meaning:
      "This video’s opening angle, length, and tone — e.g. Mystery-first · 60–90s. Chosen in Set up; shown on the Brief. Not a visual theme.",
  },
  {
    term: "Five jobs",
    meaning: "Sidebar places you work: Set up, Make video, Titles & thumbs, Viewer test, Results.",
  },
  {
    term: "Nine stages",
    meaning:
      "Top rail fine status inside those jobs (Intake → … → Learning update).",
  },
  {
    term: "Closed loop",
    meaning:
      "Every video ends in learnings that improve the next one — set up → make → ship → measure → remember.",
  },
  {
    term: "Benchmark",
    meaning:
      "The primary metric + prediction you choose when setting up; Results judges the video against it.",
  },
  {
    term: "Next move",
    meaning:
      "The floating primary CTA — the one action Loovi thinks you should take on this screen.",
  },
  {
    term: "AI details",
    meaning: "Optional receipts for an AI run: prompt version, model, cost, latency, eval, lineage.",
  },
  {
    term: "Viewer evidence",
    meaning:
      "Viewer test: capture, interview, and scene fixes from what viewers said and did. Finds where and why.",
  },
  {
    term: "Published performance",
    meaning:
      "Results: how the upload scored vs baseline, what the loop delivered, and the best next move to compound.",
  },
];
