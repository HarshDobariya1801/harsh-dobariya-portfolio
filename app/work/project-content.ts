export const projectContent = {
  "concurrent-cpp-key-value-store": {
    slug: "concurrent-cpp-key-value-store",
    number: "01",
    title: "Concurrent C++ Key-Value Store",
    deck: "A single-node, in-memory key-value server that makes concurrency, memory policy, and recovery behavior visible.",
    visual: "kv" as const,
    technologies: ["C++", "TCP/IP", "Multithreading", "CMake"],
    built: [
      "A TCP command path for GET, SET, and DEL operations.",
      "Concurrent client handling through a bounded worker pool.",
      "TTL expiration and LRU eviction for bounded in-memory state.",
      "Append-only persistence for recovery after a process restart.",
    ],
    decision: {
      title: "Keep network acceptance separate from command execution.",
      body: "A bounded worker pool prevents each accepted connection from creating unbounded execution work. The separation also makes the path from socket to state ownership easier to inspect.",
      tradeoff: "This adds queueing and synchronization work, but gives the server an explicit concurrency boundary.",
    },
    testing: [
      "The portfolio demo traces SET, GET, DEL, and restart recovery as deterministic browser simulations.",
      "The repository for this website does not contain the C++ project source or a benchmark harness, so throughput and latency claims are intentionally omitted.",
      "TTL and LRU are documented project capabilities. Their exact precedence cannot be independently verified from this website repository.",
    ],
  },
  "real-time-collaborative-workspace": {
    slug: "real-time-collaborative-workspace",
    number: "02",
    title: "Real-Time Collaborative Workspace",
    deck: "A multi-user workspace that keeps two browser sessions responsive while preserving durable document state.",
    visual: "collaboration" as const,
    technologies: ["TypeScript", "React", "Node.js", "WebSockets", "Redis", "PostgreSQL"],
    built: [
      "Editable browser sessions that synchronize changes without a page refresh.",
      "WebSocket connections for low-latency session updates.",
      "Redis Pub/Sub to share events across Node.js instances.",
      "PostgreSQL persistence for durable workspace state.",
    ],
    decision: {
      title: "Separate live fan-out from durable state.",
      body: "WebSockets carry the live edit, Redis Pub/Sub distributes it across server instances, and PostgreSQL remains the durable source of workspace state.",
      tradeoff: "The split keeps interaction responsive, but requires clear ownership between transient events and persisted versions.",
    },
    testing: [
      "The embedded demo supports editing and pasting in either browser panel, with synchronized content in the other panel.",
      "Reset restores the initial document and the interaction remains keyboard accessible.",
      "Reconnect behavior is not represented because it is not documented by the materials in this repository.",
    ],
  },
} as const;

export type ProjectSlug = keyof typeof projectContent;
export type ProjectCase = (typeof projectContent)[ProjectSlug];

