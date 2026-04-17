import express from "express";
import { addSchool, getAllSchools } from "../controllers/schoolController.js";

const router = express.Router()

router.post("/addSchool", addSchool)
router.get("/listSchools", getAllSchools)

export default router;