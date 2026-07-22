const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");
const methodOverride=require("method-override");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));

main()
  .then(() => console.log("MongoDB connection successful"))
  .catch((err) => console.error("MongoDB connection error:", err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

app.get("/", (req, res) => {
  res.send("Server is working!");
});

app.get("/chats", async (req, res) => {
  try {
    let chats = await Chat.find(); 
    res.render("index", { chats });
  } catch (err) {
    console.error(err);
    res.send("Error fetching chats");
  }
});
app.get("/chats/new",(req,res)=>{
  res.render("new")
});

app.post("/chats",(req,res)=>{
  let{from,to,message} =req.body;
  let newchat = new Chat({
    from:from,
    to:to,
    message:message,
    created_at:new Date(),
  });
newchat.save()
  .then((res)=>{
    console.log("chat was saved");
  }).catch((err)=>{
    console.log(err);
  });
  res.redirect("/chats");
});

app.get("/chats/:id/edit",async(req,res)=>{
  let{id} =req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs",{chat});
});


app.put("/chats/:id", async (req, res) => {
  let {id} = req.params;
  let {from,to,message } = req.body;
  await Chat.findByIdAndUpdate(id, { from, to, message });
  res.redirect("/chats");
});

app.delete("/chats/:id",async(req,res)=>{
  let{id}=req.params;
  let deletechat = await Chat.findByIdAndDelete(id);
console.log(deletechat);
res.redirect("/chats");
});





app.listen(7080, () => {
  console.log("Listening on port 7080");
});