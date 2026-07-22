const { text } = require("express")
const mongoose = require("mongoose")
const chatSchema = mongoose.Schema({
    from:{
        type:String,
    },
    to:{
        type:String,
    },
    message:{
        type:String,
    },
    created_at:{
        type:Date,
    },
});
const Chat =mongoose.model("Chat",chatSchema);
module.exports=Chat;