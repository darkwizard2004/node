import restaurantModel from "../models/restaurant.model.js";


//CREATE
export async function restaurantController(req,res){
    // send data = thunderClient(postman) = body = json data

    try{
        // console.log(req.body, "<- req body data");

        let {name,cuisine,contactNumber,averageCost,imageURL,rating} = req.body;
        const newRestaurant =await restaurantModel.create({name,cuisine,contactNumber,averageCost,imageURL,rating});

        // mongoose methode always return a promise so we are using await here.

        return res.status(201).json({"newRest.":newRestaurant}) //either we can use send or json
    }
    catch(error){
        res.status(500).json({"err": error})
    }
}

//READ

export async function fetchRestaurant(req,res){
    try{
        const data = await restaurantModel.find({}) //returns a promise
        if(!data){
            return res.status(404).json({"msg":"restaurant not found"})
        }
        return res.status(200).json(data)
    }
    catch(error){
        res.status(500).json({"err": error})
    }
}