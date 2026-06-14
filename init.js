const mongoose=require("mongoose");

const Chat=require("./models/chat.js"
);


main().then(()=>{console.log("connection successful")})
.catch(err=> console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats=[

{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "yush",
to: "Sherya",
msg:" please send me your notes",
created_at: new Date()

},
{
from: "sherya",
to: "janvi",
msg:" i will go to delhi tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "preeti",
msg:"i am not coming to your party",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

},
{
from: "piyush",
to: "janvi",
msg:"see you tommorow",
created_at: new Date()

}




];

Chat.insertMany(chats);
