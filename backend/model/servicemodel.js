import mongoose from "mongoose"

const userSchema = new mongoose.Schema ({

        "book_id": {type: Number},
        "book_name":{type: String},
        "price" :{type: String}

})

const servicemodel = mongoose.model("service",userSchema);

export default servicemodel;