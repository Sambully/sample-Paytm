const mongoose = require("mongoose");
mongoose.connect("");
const schema = new mongoose.Schema({
    username : String,
    firstname : String,
    lastname : String,
    password : String
});

const Users = mongoose.model('Users' , schema);


const accschema = new mongoose.Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId ,
        ref : 'Users',
        required : true
    },
    balance : {
        type : Number ,
        required : true
    }
})

const Account = mongoose.model('Account' , accschema);
module.exports = {
    Account,
    Users
}
