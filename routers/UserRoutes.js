import express from "express";
import * as UserController from "../controllers/UserControllers.js";


const router = express.Router();

// Login route
router.post('/login', UserController.login);
router.post('/register', UserController.register);
   

export default router;
