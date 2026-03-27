import { Router, type IRouter } from "express";
import healthRouter from "./health";
import receiptsRouter from "./receipts/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use(receiptsRouter);

export default router;
