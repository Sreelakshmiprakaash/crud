
import mongoose from "mongoose"
import express from "express"
import cors from "cors"
import { employee } from "./models/employee.js"


mongoose.connect("mongodb://localhost:27017/EMS")
.then(()=>{console.log("mongoDB connected successfully")})
.catch((error)=>{console.log("connection failed")})



const server=express();
server.use(express.json());

server.use(cors({origin:"http://localhost:5173"}));

server.listen(5000,()=>{console.log("server started at port 5000")});
server.post("/addEmp",async(req,res)=>{
    try{
        const{Name,Age,designation,salary}=req.body
        console.log(Name,Age,designation,salary)
        const exist=await employee.findOne({name:Name})
        if(exist){
            return res.status(400).json({message:"employee already registered"});
        
        }
        const newemp =new employee({
            name:Name,
            age:Age,
            designation:designation,
            salary:salary,
        })
        await newemp.save();
        return res.status(200).json({message:"employee registered successfully"})
        
    }
    catch(e){
        
        console.log(e)
        return res.status(500).json({message:"server error occurs"})
    }


})
server.get("/getEmp",async(req,res)=>{
    try{
        const allemployee=await employee.find()
        return res.status(200).json({message:"employee registered successfully",employee:allemployee});

    }
    catch(e){
        console.log(e)
    }
})
server.get("/getemployeedetails/:id",async(req,res)=>{
    try{
        const id=req.params.id
        console.log("Hit",id);
        const details=await employee.findById(id)
        return res.status(200).json({message:"employee registered",details})
    }
    catch(e){
        console.log(e)
         return res.status(500).json({message:"server error occurs"})
         
    }
})

server.put("/updateemployee/:id",async(req,res)=>{
    try{
        const id=req.params.id
        const {Name,Age,designation,salary}=req.body
        const updateemp=await employee.findByIdAndUpdate(id,{name:Name,age:Age,designation,salary})
        return res.status(200).json({message:"update successfully"})

    }
    catch(e){
        console.log(e)
         return res.status(500).json({message:"server error occurs"})
         
    }
})

server.delete("/delemp/:id",async(req,res)=>{
    try{
        const id=req.params.id
        const deleteemp=await employee.findByIdAndDelete(id)
return res.status(200).json({message:"delete successfully"})
    }
    catch(e){
        console.log(e)
                 return res.status(500).json({message:"server error occurs"})
    }
})