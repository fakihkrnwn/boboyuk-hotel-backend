import express from "express";
// import { createReport, getReports, getReportById, deleteReport, getReportSummary, getReportList } from "../controllers/reportController";
import { getReportSummary, getReportList } from "../controllers/reportController";
import { authMiddleware, adminMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// // router.post("/", authMiddleware, createReport);
// // router.get("/", authMiddleware, getReports);
// // router.get("/:id", authMiddleware, getReportById);
// router.delete("/:id", authMiddleware, deleteReport);
// router.post("/", createReport);
// router.get("/", getReports);
router.get("/summary", authMiddleware, adminMiddleware, getReportSummary);
router.get("/list", authMiddleware, adminMiddleware, getReportList);
// router.get("/:id", getReportById);
// router.delete("/:id", deleteReport);

export default router;
