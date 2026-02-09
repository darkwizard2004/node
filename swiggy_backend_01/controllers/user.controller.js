import userModel from '../models/user.model.js';
import bcrypt from 'bcrypt';

// register

export async function register(req,res){
    try{
        let {userName, email, password} = req.body;
        const data = await userModel.findOne({email});
        if(data){
            return res.status(409).json({message:"user already exists"});
        }
        const newUser = await userModel.create({userName, email, password: bcrypt.hashSync(password, 10)});
        
        return res.status(200).json({"newUser": newUser});
    }
    catch(error){
        res.status(500).json({"err": error})
    }
}

import { verifyToken } from '../middleware/verify.js';
import jwt from 'jsonwebtoken';
// login
export async function login(req,res){
    try{
        let {email, password} = req.body;
        const data = await userModel.findOne({email});
        if(!data){
            return res.status(403).json({message:"user does not exist"});
        }
        else{
            let validPassword = bcrypt.compareSync(password, data.password);
            if(!validPassword){
                return res.status(401).json({message:"incorrect credentials"});
            }
            var token = jwt.sign({id: data._id}, 'SECRETKEY');
            return res.status(200).json({
                user: {
                    email: data.email,
                    fullName: data.userName,
                    // password:data.password // we can get hash password but we would not as of now.
                },
                accessToken: token
        });
        }
    }
    catch(error){
        res.status(500).json({"err": error})
    }
}