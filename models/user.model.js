const  mongoose = require ('mongoose')
mongoose.connect('mongodb://127.0.0.1:27017/mydatabase')
 const userSchema =  mongoose.Schema({
    fullname : String,
    email :String,
    password  :String,
    cart : {
        type : Array,
        default: []
    },
    isadmin : Boolean,
    order : {
        type: Array,
        default: []
    },
    contant : Number,
    picture : String,
 });
module.exports = mongoose.model('User', userSchema);