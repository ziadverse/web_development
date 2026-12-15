const mongoose = require('mongoose');

const uri = "mongodb+srv://ziadamer2006_db_user:Ziad2006amer@labpractice.abcfcbv.mongodb.net/"

const connectDatabase = async () => {
    try{
        await mongoose.connect(uri);
        console.log(`Successful Connection to MongoDB`);
    } catch(error){
    console.log(error);
    throw error;
    }
};


module.exports = connectDatabase;