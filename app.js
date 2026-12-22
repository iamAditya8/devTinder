const express =require("express");
const app=express();
const connectDB=require("./database.js");

app.get(
    "/hello",
     (req, res, next) => {
    console.log("First middleware");
});

connectDB()
                        .then(()=>{
                            console.log("starting server");
                            app.listen(7777,()=>{
                             console.log("port is at 7777")
                            });
 
                        })
                        .catch((err)=>{
                            console.log("Database connection failed".err);
                        });


