//db related
import mongoose from 'mongoose';

//schema
// const { Schema } = mongoose; //here we are destructuring Schema from mongoose.
// instead we can do it more quickly using :

const restaurantSchema = new mongoose.Schema({
    name: String,
    cuisine: [String],
    contactNumber: String,
    averageCost: Number,
    rating: Number,
    imageURL: String
});


//model

const restaurantModel = mongoose.model('Restaurant', restaurantSchema);

//exporting the model
export default restaurantModel;