const mongoose = require("mongoose")

const serviceSchema = new mongoose.Schema({
    categoryId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category"
    },
    name : {
        type :String,
        required : true
    },
    priceOptions : [
        {
            duration : {
                type :String,
                enum : ["Hourly","Weekly","Monthly"]
            },
            price : Number,
            type : {
                type : String
            }
        }
    ]
},{timestamps : true})

module.exports = mongoose.model("Service",serviceSchema)