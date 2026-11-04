
import express from "express";
import educationCtrl from "../controllers/education.controller.js";

const router = express.Router();

router
  .route("/api/education")
  .get(educationCtrl.list)
  .post(educationCtrl.create);

router
  .route("/api/education/:educationId")
  .get(educationCtrl.read)
  .put(educationCtrl.update)
  .delete(educationCtrl.remove);

router.param("educationId", educationCtrl.educationByID);

export default router;
