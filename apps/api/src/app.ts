import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";

const app: Express = express();

app.disable("x-powered-by");

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(pinoHttp());

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "LATTICE API IS RUNNING",
    timestamp: new Date().toISOString(),
  });
});

export default app;
