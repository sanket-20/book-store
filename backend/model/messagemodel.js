import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String},
    email: {type: String},
    message: {type: String},
   
});

const messagemodel = mongoose.model("message", userSchema);

 export default messagemodel;