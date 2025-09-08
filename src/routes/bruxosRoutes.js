import express from "express"; 
import { getAllBruxos, bruxosById } from "../controllers/bruxosController.js"; 

const router = express.Router(); 

router.get("/", getAllBruxos);
router.get("/:id", bruxosById);

export default router; 
