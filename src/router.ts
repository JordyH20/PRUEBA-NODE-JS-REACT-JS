
import { Router } from "express";
import { registerUser } from "./controllers/user.controller";
import { login, logout, dashboard } from "./controllers/auth.controller";

const router = Router();

//AUTH ROUTES
router.post("/login", login);
router.post("/logout", logout);

// USERS
router.post("/register", registerUser);
router.get("/dashboard", dashboard);


export default router;