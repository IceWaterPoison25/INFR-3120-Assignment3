const { default: mongoose, Collection } = require("mongoose");

let peopleModel = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    email: String
},
{
    Collection:"people"
});
module.exports = mongoose.model('People', peopleModel);