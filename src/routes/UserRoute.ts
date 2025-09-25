import { Router } from "express";
import UserController from "../controllers/UserController.js";


const router = Router();

router.get("/", (req, res) => UserController.getAll(req, res));


export default router;
