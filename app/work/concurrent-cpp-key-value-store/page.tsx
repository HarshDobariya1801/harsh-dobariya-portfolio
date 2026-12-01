import type { Metadata } from "next";
import ProjectCasePage from "../ProjectCasePage";
import { projectContent } from "../project-content";

export const metadata: Metadata = {
  title: "Concurrent C++ Key-Value Store | Harsh Dobariya",
  description: projectContent["concurrent-cpp-key-value-store"].deck,
  alternates: { canonical: "/work/concurrent-cpp-key-value-store" },
};

export default function KeyValueStorePage() {
  return <ProjectCasePage project={projectContent["concurrent-cpp-key-value-store"]} />;
}

