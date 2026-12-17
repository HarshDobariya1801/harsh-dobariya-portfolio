export default function RoomArchitecture({ kind }: { kind: "kv" | "collaboration" }) {
  const nodes = kind === "kv"
    ? ["TCP clients", "Listener", "Worker pool", "KV engine", "Memory + AOF"]
    : ["Browser A", "Node server", "Redis Pub/Sub", "Node server", "Browser B"];
  return (
    <div className={`room-architecture ${kind}`} role="img" aria-label={kind === "kv" ? "TCP clients pass through a bounded worker pool into the key-value engine and append-only persistence" : "Two browsers synchronize through WebSocket servers and Redis Pub/Sub while PostgreSQL stores durable state"}>
      <div>{nodes.map((node, index) => <span key={`${node}-${index}`}>{node}<i /></span>)}</div>
      <p>{kind === "kv" ? "TTL expiry / LRU eviction / append-only recovery" : "WebSocket presence / Redis fan-out / PostgreSQL durability"}</p>
    </div>
  );
}
