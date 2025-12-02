import * as  StudentControllers from '../controllers/StudentController.js';
import express from "express";
import checkToken from "../middleware/authenticationHandler.js";

const studentRoutes = express.Router();

studentRoutes.use(checkToken);
studentRoutes.get('/all', StudentControllers.fetchStudent);
studentRoutes.post('/new', StudentControllers.createStudent) 
studentRoutes.put('/edit/:studentId', StudentControllers.deletestudent);
studentRoutes.delete('/delete/:studentId', StudentControllers.deletestudent);



export default studentRoutes;

