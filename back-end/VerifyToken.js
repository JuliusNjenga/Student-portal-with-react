const jwt = require('jsonwebtoken');
const port = 4000;
require('dotenv').config();

function VerifyToken(req , res , next){
    const authHeader = req.headers.authorization;
    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(403).send({message : 'Token invalid or expired'});
    }

    const GetToken = authHeader.split(' ')[1];
    try {
        const decode = jwt.verify(GetToken , process.env.JWT_TOKEN);
        req.user = decode;
        next();
        
    } catch (error) {
        return res.status(403).send({message : 'Error on Verify token'});
        
    }
    
}

module.exports = VerifyToken;