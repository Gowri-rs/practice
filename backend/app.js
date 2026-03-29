const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
const feedbackRoutes = require('./routes/feedbackRoutes');
const db = require('./db');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/feedback" , feedbackRoutes);
db();
const PORT = process.env.PORT || 5000;

app.listen(PORT , () =>{
    console.log(`server running on ${PORT}`)
})

