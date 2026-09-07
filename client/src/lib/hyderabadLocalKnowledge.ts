// LocalLoop Milestone 1 — separate local/student reports.
// These are demo records for the prototype and are intentionally kept separate from official place data.
export type LocalKnowledgeStatus = "verified" | "pending" | "needs_evidence" | "rejected";
export type LocalKnowledgeKind = "recommendation" | "correction" | "road_condition" | "crowd" | "cost" | "access";

export type LocalKnowledgeReport = {
  id: string;
  placeId: string;
  contributorId: string;
  contributorName: string;
  contributorRole: "Verified Student Local" | "Community Contributor";
  content: string;
  informationType: LocalKnowledgeKind;
  createdAt: string;
  lastUpdated: string;
  confidence: number;
  verified: boolean;
  status: LocalKnowledgeStatus;
  supportingReports: number;
  evidence: string[];
  sourceLabel: string;
  conflictGroup?: string;
};

export const hyderabadLocalKnowledge: LocalKnowledgeReport[] = [
  {
    id: "lk-golconda-bike-01",
    placeId: "golconda_fort",
    contributorId: "student-rahul-k",
    contributorName: "Rahul Kumar",
    contributorRole: "Verified Student Local",
    content: "The main approach is reachable by car, but the final stretch gets congested after 5 PM. A bike is easier for the last approach and viewpoint loop.",
    informationType: "road_condition",
    createdAt: "2026-09-05",
    lastUpdated: "2026-09-06",
    confidence: 0.93,
    verified: true,
    status: "verified",
    supportingReports: 3,
    evidence: ["time-stamped approach photos", "two supporting student reports"],
    sourceLabel: "Demo verified student report",
    conflictGroup: "golconda-access"
  },
  {
    id: "lk-golconda-car-02",
    placeId: "golconda_fort",
    contributorId: "student-sana-m",
    contributorName: "Sana Mohammed",
    contributorRole: "Verified Student Local",
    content: "Car access is possible at the main gate in the morning; parking fills quickly on weekends.",
    informationType: "access",
    createdAt: "2026-09-04",
    lastUpdated: "2026-09-04",
    confidence: 0.88,
    verified: true,
    status: "verified",
    supportingReports: 2,
    evidence: ["parking entrance photo", "morning visit log"],
    sourceLabel: "Demo verified student report",
    conflictGroup: "golconda-access"
  },
  {
    id: "lk-charminar-crowd-01",
    placeId: "charminar",
    contributorId: "student-aisha-r",
    contributorName: "Aisha Rahman",
    contributorRole: "Verified Student Local",
    content: "The east gate is moving faster before 9 AM. Laad Bazaar becomes much busier after the market opens.",
    informationType: "crowd",
    createdAt: "2026-09-06",
    lastUpdated: "2026-09-06",
    confidence: 0.95,
    verified: true,
    status: "verified",
    supportingReports: 4,
    evidence: ["two time-stamped field notes", "four supporting locals"],
    sourceLabel: "Demo verified student report"
  },
  {
    id: "lk-lumbini-fee-01",
    placeId: "lumbini_park",
    contributorId: "student-vikram-p",
    contributorName: "Vikram Prasad",
    contributorRole: "Verified Student Local",
    content: "The listed entry fee matched the adult ticket on the last visit; boating is a separate on-site decision.",
    informationType: "cost",
    createdAt: "2026-09-01",
    lastUpdated: "2026-09-03",
    confidence: 0.86,
    verified: true,
    status: "verified",
    supportingReports: 1,
    evidence: ["ticket counter photo"],
    sourceLabel: "Demo verified student report"
  }
];

export const localKnowledgeRules = [
  "Local/student reports remain separate from official or government sources.",
  "A report is not shown as verified until evidence and review status support it.",
  "Conflicting reports remain visible with dates, confidence, and contributor context.",
  "User submissions begin as pending review and never become verified automatically."
] as const;

