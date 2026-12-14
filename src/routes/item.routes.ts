import { Router } from "express";
import * as items from "../controllers/item.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);
router.get("/", items.list);
router.post("/", items.create);
router.delete("/:id", items.remove);
export default router;
