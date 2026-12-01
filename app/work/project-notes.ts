// First-person context approved for publication. Keep implementation claims aligned with project-content.ts.
export const projectNotes: Partial<Record<"concurrent-cpp-key-value-store" | "real-time-collaborative-workspace", string>> = {
  "concurrent-cpp-key-value-store":
    "The hardest part was not the command syntax. It was keeping state changes understandable once concurrent clients, expiration, eviction, and recovery all touched the same data. I separated network acceptance from command execution and made each policy visible instead of hiding everything behind one abstraction. If I rebuilt it, I would start with deterministic failure tests and a reproducible benchmark harness, then use those results to decide where optimization is actually worth the complexity.",
  "real-time-collaborative-workspace":
    "The difficult part was deciding which work needed to feel immediate and which work needed to be durable. WebSockets handle the live session, Redis carries edits between server instances, and PostgreSQL stores the workspace state. If I extended it, I would define reconnect and conflict replay rules earlier and test dropped connections before adding more collaboration features.",
};

