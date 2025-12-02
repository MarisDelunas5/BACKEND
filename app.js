import express from "express";
import cors from "cors";
import dotenv from "dotenv/config.js";
import studentRoutes from "./routers/StudentRoutes.js";
import bookRoutes from "./routers/BookRoutes.js";
import userRoutes from "./routers/UserRoutes.js";


const app = express();

let corsOption = {
    origin: process.env.ORIGIN
}


app.use(express.json());
app.use(cors(corsOption));


app.use((req, res, next) => {
    console.log(req.path , req.method);
    next();
})

app 
try{
    app.listen(process.env.PORT || 5000, () =>{
        console.log(`Listening to post ${process.env.PORT || 5000}...`);
    });
}catch(e){
    console.log(e);
}


app.use('/student', studentRoutes);
app.use('/book', bookRoutes);
app.use('/user', userRoutes);

/*const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
});*/
