const mongoose = require("mongoose");
const Chat = require("./models/chat.js")

main()
  .then(() => {
    console.log("connection is working");
  })
  .catch((err) => {
    console.log(err, "something went wrong");
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let chats = Chat.insertMany([
    {
    from:"nishu",
    to:"nishwanth",
    message:"how are you!",
    created_at: new Date(),
    },

    {
    from:"nishwanth",
    to:"nishu",
    message:"I'm good",
    created_at: new Date(),
    },
    {
    from:"nishu",
    to:"nishwanth",
    message:"hello world",
    created_at: new Date(),
    }
]);