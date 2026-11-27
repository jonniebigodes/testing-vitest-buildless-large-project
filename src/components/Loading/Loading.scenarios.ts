import type { LoadingProps } from "./Loading";

const contexts = {
  Files: ["Loading files","The workspace files will appear here.","Your files are ready."],
  Reports: ["Preparing reports","We are gathering the latest figures.","Reports are ready to view."],
  Dashboard: ["Opening dashboard","Fetching activity for your workspace.","The dashboard is available."],
  Profile: ["Loading profile","Fetching account details.","Your profile is available."],
  Invoice: ["Downloading invoice","The document is being prepared.","Your invoice is ready."],
} as const;

function example(
  context: keyof typeof contexts,
  mode: "spinner" | "start" | "still" | "skeleton" | "skeletonStart" | "progress" | "indeterminate" | "ready",
): LoadingProps {
  const [label, description, content] = contexts[context];
  if (mode === "ready") return { label, loading: false, children: content };
  if (mode === "progress" || mode === "indeterminate") {
    return { label, description, variant: "progress", progress: mode === "progress" ? 35 : undefined };
  }
  if (mode === "skeleton" || mode === "skeletonStart") {
    return { label, description, variant: "skeleton", align: mode === "skeletonStart" ? "start" : "center" };
  }
  return { label, description, align: mode === "start" ? "start" : "center", animated: mode !== "still" };
}

export const loadingScenarios = {
  Default: example("Files", "spinner"),
  FilesStart: example("Files", "start"),
  FilesStill: example("Files", "still"),
  FilesSkeleton: example("Files", "skeleton"),
  FilesSkeletonStart: example("Files", "skeletonStart"),
  FilesProgress: example("Files", "progress"),
  FilesIndeterminate: example("Files", "indeterminate"),
  FilesReady: example("Files", "ready"),
  ReportsSpinner: example("Reports", "spinner"),
  ReportsStart: example("Reports", "start"),
  ReportsStill: example("Reports", "still"),
  ReportsSkeleton: example("Reports", "skeleton"),
  ReportsSkeletonStart: example("Reports", "skeletonStart"),
  ReportsProgress: example("Reports", "progress"),
  ReportsIndeterminate: example("Reports", "indeterminate"),
  ReportsReady: example("Reports", "ready"),
  DashboardSpinner: example("Dashboard", "spinner"),
  DashboardStart: example("Dashboard", "start"),
  DashboardStill: example("Dashboard", "still"),
  DashboardSkeleton: example("Dashboard", "skeleton"),
  DashboardSkeletonStart: example("Dashboard", "skeletonStart"),
  DashboardProgress: example("Dashboard", "progress"),
  DashboardIndeterminate: example("Dashboard", "indeterminate"),
  DashboardReady: example("Dashboard", "ready"),
  ProfileSpinner: example("Profile", "spinner"),
  ProfileStart: example("Profile", "start"),
  ProfileStill: example("Profile", "still"),
  ProfileSkeleton: example("Profile", "skeleton"),
  ProfileSkeletonStart: example("Profile", "skeletonStart"),
  ProfileProgress: example("Profile", "progress"),
  ProfileIndeterminate: example("Profile", "indeterminate"),
  ProfileReady: example("Profile", "ready"),
  InvoiceSpinner: example("Invoice", "spinner"),
  InvoiceStart: example("Invoice", "start"),
  InvoiceStill: example("Invoice", "still"),
  InvoiceSkeleton: example("Invoice", "skeleton"),
  InvoiceSkeletonStart: example("Invoice", "skeletonStart"),
  InvoiceProgress: example("Invoice", "progress"),
  InvoiceIndeterminate: example("Invoice", "indeterminate"),
  InvoiceReady: example("Invoice", "ready"),
  ProgressZero: { label: "Queued for upload", progress: 0, variant: "progress" },
  ProgressComplete: { label: "Upload complete", progress: 100, variant: "progress" },
  ProgressAboveMaximum: { label: "Finalizing synchronization", progress: 125, variant: "progress" },
  ProgressBelowMinimum: { label: "Waiting for a connection", progress: -5, variant: "progress" },
  ProgressFractional: { label: "Uploading attachments", progress: 72.5, variant: "progress", align: "start" },
  StaticSkeleton: { label: "Loading product cards", variant: "skeleton", animated: false },
  ShortLabel: { label: "Saving" },
  LongLabel: { label: "Checking your workspace for the latest version of its configuration" },
  Localized: { label: "A carregar a página", description: "A aguardar uma ligação ao servidor.", variant: "spinner" },
  PendingContent: { label: "Opening your workspace", children: "Welcome to your workspace." },
} satisfies Record<string, LoadingProps>;
