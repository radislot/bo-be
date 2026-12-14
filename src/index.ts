import app from "./app.js";
import { env } from "./config/env.js";
import { connectMySQL } from "./config/mysql.js";
import { connectMongo } from "./config/mongo.js";

async function start() {
  await Promise.all([connectMySQL(), connectMongo()]);
  app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}`));
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
