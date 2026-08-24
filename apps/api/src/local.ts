import { createApp } from "./app";
import { InMemoryRatingsStore } from "./store";

// Local dev entry point. Defaults to an in-memory store (no Docker/DynamoDB Local required —
// see README for the optional DynamoDB Local setup if you want closer-to-prod behaviour).
// Set SKIP_AUTH=true (default here) to bypass Cognito for local iteration.
const port = Number(process.env.PORT ?? 3001);
const store = new InMemoryRatingsStore();
const app = createApp(store);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port} (SKIP_AUTH=${process.env.SKIP_AUTH ?? "false"})`);
});
