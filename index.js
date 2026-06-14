const express=require("express");
const app=express();

const port=3032;
const mongoose=require("mongoose");
const path=require('path');
const Chat=require("./models/chat.js"
);



app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use (express.static(path.join(__dirname,"public")))


main().then(()=>{console.log("connection successful")})
.catch(err=> console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

  app.get("/chats", async (req,res)=>{
    let chats=await Chat.find();

    res.render("index",{chats});

  })




app.get("/",(req,res)=>{
    res.send("i am response");
})
app.listen(port,()=>{
    console.log(`i am listening at port ${port}`);

})
