import mongoose, { Schema } from "mongoose";

const employeeschema=new Schema({
    name:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
    designation:{
        type:String,
        required:true,
    },
    salary:{
        type:Number,
        required:true,
    },
},
{timestamps:true})
const employee=mongoose.model("employee",employeeschema);
export{employee}