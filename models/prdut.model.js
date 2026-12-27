const  mongoose = require ('mongoose')

 const productSchema =  mongoose.Schema({
    image : String,
    name:String,
    price:Number,
    discount : {
        type : number,
        default: 0
    },
    
    order : {
        type: Array,
        default: []
    },
    bgcolour : Number,
    pannelcolour: String,
    textcolour: String,
 });
module.exports = mongoose.model('Product', productSchema);