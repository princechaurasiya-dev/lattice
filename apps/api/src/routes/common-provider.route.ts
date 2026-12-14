import { Router } from "express";
import { getCommonProviders } from "../controllers/common-provider.controller";

const router = Router();

router.get("/", getCommonProviders);

export default router;
