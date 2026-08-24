import serverlessHttp from "serverless-http";
import { createApp } from "./app";
import { DynamoRatingsStore } from "./dynamo-store";

const tableName = process.env.TABLE_NAME;
if (!tableName) {
  throw new Error("TABLE_NAME env var is required in the Lambda runtime (set by infra/lib/api-stack.ts)");
}

const store = new DynamoRatingsStore(tableName);
const app = createApp(store);

export const handler = serverlessHttp(app);
