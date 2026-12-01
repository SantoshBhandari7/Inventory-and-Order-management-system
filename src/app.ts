import express, { NextFunction, Request, Response } from "express";

const app = express();

app.use(express.json());
app.get("/",(req:Request, res:Response, next:NextFunction)=>{
    res.status(200).json({
        message:"Server is running",
        success:true,
        status:"success",
        data:null,
    })
})



export default app;
