import type { Metadata } from "next";
import ProjectCasePage from "../ProjectCasePage";
import { projectContent } from "../project-content";

export const metadata: Metadata = {
  title: "Real-Time Collaborative Workspace | Harsh Dobariya",
  description: projectContent["real-time-collaborative-workspace"].deck,
  alternates: { canonical: "/work/real-time-collaborative-workspace" },
};

export default function CollaborativeWorkspacePage() {
  return <ProjectCasePage project={projectContent["real-time-collaborative-workspace"]} />;
}
