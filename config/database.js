
const mongoose = require("mongoose");

require('dotenv').config();

const conncetWithDb = () => {
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser: true,
        useUnifiedTopology: true,
    }).then(console.log("DB Connected Successfully "))
    .catch( (err) => {
        console.log("DB Cnnection Failure");
        console.log(err);
        process.exit(1);
    
    } )
    };

module.exports = conncetWithDb;

