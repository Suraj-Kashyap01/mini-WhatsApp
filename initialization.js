const { default: mongoose } = require("mongoose");
const Chat=require("./models/chat.js")

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(`${process.env.MONGODB_URL}/whatsapp`);

console.log("mongoose connected to db");
}
 let allchat= [
  // {
  //   to: "Alice",
  //   from: "Bob",
  //   msg: "Hey! Long time no see.",
  //   create_at: new Date()
  // },
  // {
  //   to: "Charlie",
  //   from: "Dave",
  //   msg: "Let's catch up this weekend!",
  //   create_at: new Date()
  // },
  // {
  //   to: "Eve",
  //   from: "Frank",
  //   msg: "Don't forget the meeting tomorrow.",
  //   create_at: new Date()
  // },
  // {
  //   to: "Grace",
  //   from: "Heidi",
  //   msg: "Congrats on your promotion!",
  //   create_at: new Date()//.toLocaleString()
  // },
  // {
  //   to: "Ivan",
  //   from: "Judy",
  //   msg: "Can you review my code?",
  //   create_at: new Date()//.toLocaleString()
  // }
];
 Chat.insertMany(allchat);
