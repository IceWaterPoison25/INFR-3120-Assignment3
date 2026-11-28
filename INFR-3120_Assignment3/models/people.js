const { default: mongoose, Collection } = require("mongoose");

let peopleModel = mongoose.Schema({
    name: String,
    description: String,
    price: Number,
},
{
    Collection:"people"
});
module.exports = mongoose.model('People', peopleModel);