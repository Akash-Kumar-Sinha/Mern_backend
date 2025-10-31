import express from "express";
import registerUsers from "../controllers/registerUsers.ts"
import referalUsername from "../controllers/getReferrals.ts";

const router = express.Router();

router.post("/register", registerUsers);

router.get("/referral/:username", referalUsername);

export default router;
