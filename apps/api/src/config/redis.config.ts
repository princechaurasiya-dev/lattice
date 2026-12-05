import Redis from "ioredis";
import logger from "./logger.config";

const redis = new Redis(process.env.REDIS_URL!, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  lazyConnect: true,
});

export async function connectRedis(): Promise<void> {
  await redis.connect();
  await redis.ping();

  logger.info("redis connected");
}

export async function disconnectRedis(): Promise<void> {
  if (redis.status !== "end") {
    await redis.quit();
  }
}

export default redis;
