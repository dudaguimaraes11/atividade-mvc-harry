import express from "express"; 
import { getAllPocoes, pocoesById } from "../controllers/pocoesController.js"; 

const router = express.Router(); 

router.get("/", getAllPocoes);
router.get("/:id", pocoesById);

export default router; 
