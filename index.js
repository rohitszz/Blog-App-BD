
const express = require('express');
const app = express();

require( 'dotenv').config();
const PORT = process.env.PORT || 3000;

//middleware
app.use(express.json());

const blog = require('./routes/blog');

app.use('/api/v1', blog);

const connectWithDb = require('./config/database');
connectWithDb();

app.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);
})

app.get('/', (req, res) => {
    res.send("This is your Dummy Page");
    console.log("server at 3000");
});