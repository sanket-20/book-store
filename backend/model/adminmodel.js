import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {type: String},
    username: {type: String},
    email: {type: String},
    password: {type: String},
    confirmpassword: {type: String},
});

const AdminModel = mongoose.model("admin", userSchema);

 export default AdminModel;