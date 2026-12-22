const mongoose=require("mongoose");

const connectDB= async ()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/devTinder");

    console.log("Database connected succesfully");
}

module.exports=connectDB;