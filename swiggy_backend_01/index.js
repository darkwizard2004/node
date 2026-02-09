//create server

import express from 'express';
const app = express();
app.use(express.json());

import restaurantRoute from './route/restaurant.route.js';
restaurantRoute(app);

import userRoute from './route/user.route.js';
userRoute(app);

import mongoose from 'mongoose';
mongoose.connect('mongodb+srv://saru84311_db_user:him5BY4BE54ZcTQX@cluster0.hn7zemu.mongodb.net/')
.then(()=>{console.log('connected to mongoDB')})
.catch(()=>{console.log('not connected to mongoDB')})


app.get('/', (req,res)=>{
    res.send('welcome to swiggy backend and thanks a lot');
});


const PORT = 5050;
app.listen(PORT, ()=>{
    console.log(`server is running at port: ${PORT}`);
})

// swiggy_2 project
// saru84311_db_user
// him5BY4BE54ZcTQX
// mongodb+srv://saru84311_db_user:him5BY4BE54ZcTQX@cluster0.hn7zemu.mongodb.net/

// saru84311_db_user
// EmMzuYdeXxsfesPe
// mongodb+srv://saru84311_db_user:DZ1sY8sW26WfrVAb@cluster0.f4x81ac.mongodb.net/