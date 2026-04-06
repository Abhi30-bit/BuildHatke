const express = require('express')
const mongoose = require('mongoose');
const userRegRouter = require('./Router/userRegRouter');
const app= express();
const cors =require('cors');
const contractorRoute = require('./Router/contractorRoute');
const ProjectRouter = require('./Router/ProjectRouter');
const bidRoute = require('./Router/bidRouter');
const port= 3000;
mongoose.connect('mongodb://localhost:27017/Buildhatke').then(()=>{
    console.log("DB connected")
}).catch((err)=>{
    console.log(err);
})
app.use(cors())
app.use(express.json())


app.use('/api/reg',userRegRouter);
app.use('/api/con/reg',contractorRoute);
app.use('/api/user/project',ProjectRouter);
app.use('/api/bid',bidRoute);




app.listen(port,()=>console.log(`Running on ${port}`));
