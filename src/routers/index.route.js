import { Router } from "express";
import authRouter from "./auth.route.js";
import postRouter from "./post.route.js"

const router = Router();

// ----- /api/auth
router.use("/auth", authRouter);

// -----  /api/posts
router.use("/posts", postRouter)


export default router;