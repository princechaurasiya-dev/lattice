import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "../config/auth.config";
import commonProviderRouter from "./common-provider.route";

const router = express.Router();

router.all("/authentication/{*any}", toNodeHandler(auth));
router.use("/common-providers", commonProviderRouter);

export default router;
