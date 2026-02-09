
import jwt from 'jsonwebtoken';
import userModel from '../models/user.model.js';

export function verifyToken(req, res, next){
    if(req.headers && req.headers.authorization && req.headers.authorization.split(' ')[0] === "JWT"){
        jwt.verify(
            req.headers.authorization.split(' ')[1],
            'SECRETKEY',
            async function(err, verifiedToken){
                if(err){
                    return res.status(403).json({message: "Invalid Token"});
                }
                const user = await userModel.findById(verifiedToken.id) 
                console.log(req.user,"before");
                req.user = user;
                console.log(req.user,"after");
                next();
            }
        );
    }
    else{
        return res.status(404).json({message: "Token is not present"});
    }
}