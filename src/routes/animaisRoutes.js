import express from "express"; 
import { animaisById, getAllAnimais } from "../controllers/animaisController.js"; 

const router = express.Router(); 

router.get("/", getAllAnimais);
router.get("/:id", animaisById);

export default router; 
