const { default: mongoose } = require("mongoose");

const chatSchema=mongoose.Schema({
    from:{
        type:String,
        require:true,
    },
    to:{
        type:String,
        require:true,
    },
    msg:{
        type:String,
    },
    create_at:{
        type:Date,
        require:true,
    }
});
// const Chat=mongoose.model("Chat",chatSchema);
// module.exports=Chat;
//short way
module.exports = mongoose.model("Chat", chatSchema);