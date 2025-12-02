import * as  BookControllers from '../controllers/BookController.js';
import express from "express";
import checkToken from "../middleware/authenticationHandler.js";

const bookRoutes = express.Router();


bookRoutes.use(checkToken);
bookRoutes.get('/all', BookControllers.fetchBooks);
bookRoutes.post('/new', BookControllers.createBook) 
bookRoutes.put('/edit/:bookId', BookControllers.editBook);
bookRoutes.delete('/delete/:bookId', BookControllers.deleteBook);


export default bookRoutes;


