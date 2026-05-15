import { Router, type IRouter } from "express";
import healthRouter from "./health";
import sessionsRouter from "./sessions";
import toolsRouter from "./tools";
import tasksRouter from "./tasks";
import dashboardRouter from "./dashboard";
import aiRouter from "./ai";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(authRouter);
router.use(healthRouter);
router.use(sessionsRouter);
router.use(toolsRouter);
router.use(tasksRouter);
router.use(dashboardRouter);
router.use(aiRouter);

export default router;
