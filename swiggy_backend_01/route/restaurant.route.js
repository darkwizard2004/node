// import { fetchRestaurant, restaurantController, updateRestaurant, deleteRestaurant } from "../controllers/restaurant.controller.js";\

import { fetchRestaurant, restaurantController} from "../controllers/restaurant.controller.js";
import {verifyToken} from '../middleware/verify.js';

export default function restaurantRoute(app){

    app.post('/api/restaurants',verifyToken, restaurantController);
    app.get('/api/restaurants',verifyToken, fetchRestaurant);
    // app.patch('/api/restaurants/:id',verifyToken, updateRestaurant);
    // app.delete('/api/restaurants/:id',verifyToken, deleteRestaurant);
}