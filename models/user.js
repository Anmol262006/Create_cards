const mongoose = require('mongoose');
mongoose.connect(`mongodb://127.0.0.1:27017/user`).then(()=>{
    console.log('connected Successfully');
    
}).catch((err) => {
    console.log("Errot occured : " ,err);
    
})

const userSchema = mongoose.Schema({
    name : String , 
    email : {type : String , unique : true } , 
    image : {type : String , unique : true }
})

module.exports = mongoose.model('user' , userSchema)