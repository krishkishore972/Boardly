import { Router } from "express";
const router = Router();
import { signUp, login,createRoom } from "../controllers/user";
import { middleware } from "../middleware/jwt";

router.post("/signup", signUp);
router.post("/login", login);
router.post("/create-room", middleware,createRoom)

export default router;