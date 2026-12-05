import "dotenv/config";
import { createServer } from "node:http";
import app from "./app";
import { connectDatabase, disconnectDatabase } from "./config/database.config";
import { connectRedis, disconnectRedis } from "./config/redis.config";
import logger from "./config/logger.config";

const PORT = Number(process.env.PORT) || 5000;

const server = createServer(app);

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase();
    await connectRedis();

    server.listen(PORT, () => {
      logger.info(`server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error(PORT, "Error during server startup:", error);
    await Promise.allSettled([disconnectDatabase(), disconnectRedis()]);
    process.exit(1);
  }
}

async function shutdown(signal: string): Promise<void> {
  logger.info(`${signal} received. Shutting down...`);

  server.close(async () => {
    await Promise.allSettled([disconnectDatabase(), disconnectRedis()]);
    logger.info("Server closed.");
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

void bootstrap();
