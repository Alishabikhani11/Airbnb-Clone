const express=require("express");
const router=express.Router();

//users
router.get("/",(req,res)=>{
    res.send("GET for users");
});

//users-id
router.get("/:id",(req,res)=>{
    res.send("GET for users id");
});

//post
router.post("/",(req,res)=>{
    res.send("POST for users");
});

//Delete
router.delete("/:id",(req,res)=>{
    res.send("Delete for user id");
});

module.exports=router;