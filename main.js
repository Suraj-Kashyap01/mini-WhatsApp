const express=require("express");
const app=express();
const path=require("path");
const Chat=require("./models/chat.js")
const mongoose = require('mongoose');
require('dotenv').config(); 

const methodOverride = require("method-override");
app.use(methodOverride("_method"));



app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}))

main().catch(err => console.log(err));
async function main() {
 // mongodb://localhost:27017
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
  console.log("mongoose connected");
}

// let chat1=new Chat({
//   to:"aparna",
//   from:"neha",
//   msg:"meet me now",
//   create_at: new Date(),
// })
// chat1.save().then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })

app.get("/chats",async(req,res)=>{
  let chats=await Chat.find();
  res.render("main.ejs",{chats});
})
//new form route
app.get("/chats/new",(req,res)=>{
  res.render("form.ejs");
})
//new form post route
app.post("/chats",(req,res)=>{
  let {from,to,msg}=req.body;
  console.log(req.body);
  console.log("Inp",from,to,msg)
  let newchat=new Chat({
    from:from,
    to:to,
    msg:msg,
    create_at:new Date()
  });
    newchat.save()
  .then((res)=>{
    console.log(res);
  })
  .catch((err)=>{
    console.log(err);
  })
  res.redirect("/chats");
})
//edit route
app.get("/chats/:id/edit",async (req,res)=>{
  let {id}=req.params;
  let editChat= await Chat.findById(id);
  res.render("edit.ejs",{editChat});
})
app.put("/chats/:id",async (req,res)=>{
  let {id}=req.params;
  let {msg:newMsg}=req.body;
  console.log(newMsg);
  
   let as= await Chat.findByIdAndUpdate(id,{msg:newMsg});
   console.log(as);
   
  res.redirect("/chats");
})
//delete route
app.delete("/chats/:id",async(req,res)=>{
  let {id}=req.params;
  let deletedChat=await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
})
app.listen(3000,()=>{
  console.log("server is listen at port 3000");
})