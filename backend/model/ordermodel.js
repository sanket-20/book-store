import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    book_id: {type: Number},
    book_name: {type: String},
    price: {type: String},
    Address:{type:String}
    
});


const ordermodel = mongoose.model("Orders",userSchema);

export default ordermodel;