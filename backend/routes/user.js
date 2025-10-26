const express = require("express");
const { JsonWebTokenError } = require("jsonwebtoken");
const { Account ,Users} = require ("../db");
const  {authMiddleware}  = require("../middleware");
const jwt  = require("jsonwebtoken");
const zod = require("zod");
const { JWT_SECRET } = require("../config");
const router = express.Router();
const signupbody = zod.object({
    username : zod.string().email(),
    firstname : zod.string(),
    lastname : zod.string(),
    password : zod.string()
})

router.post("/signup" , async function(req,res){
    try{
        const {success} = signupbody.safeParse(req.body);      
    if(!success){
        return res.status(411).json({
            msg : "Email already taken / Incorrect inputs"
        })
    }

    const exhists = await Users.findOne({
        username : req.body.username ,
    })
    if(exhists){
        return res.status(411).json({
            msg : "Email already taken / Incorrect inputs"
        })
    }
    const user = await Users.create({
        username : req.body.username,
        firstname : req.body.firstname,
        lastname : req.body.lastname,
        password : req.body.password              
    })
    const userId = user._id;

    // account
    await Account.create({
        userId : userId,
        balance : 1+Math.random()*10000
    })
    //

    const token = jwt.sign({
        userId
    },JWT_SECRET);
    return res.status(200).json({
        msg : "User created succesfully",
        token : token
    })
    }catch(error){
        console.error("--- SIGNUP CRASH ERROR ---", error);
        return res.status(500).json({
            message: "An internal server error occurred."
        });
    }
})

const signinbody = zod.object({
    username : zod.string().email(),
    password : zod.string()
})

router.post("/signin" , async function(req,res){
    const {success} = signinbody.safeParse(req.body);
    if(!success){
        return res.status(411).json({
            msg : "Incorrect inputs"
        })
    }

    const check = await Users.findOne({
        username : req.body.username,
        password : req.body.password      
    })
    if(check){
        const token = jwt.sign({
            userId : check._id
        },JWT_SECRET)
        return res.status(200).json({
            token
        })
    }
    return res.status(411).json({
        msg : "Incorrect inputs"
    })
})

const updateuser = zod.object({
    firstname : zod.string().optional(),
    lastname : zod.string().optional(),
    password : zod.string().optional()
})

router.put("/",authMiddleware,async function(req,res){
    const {success} = updateuser.safeParse(req.body);
    if(!success){
        return res.status(411).json({
            msg : "error whlie updating"
        })
    }
    await Users.updateOne({
        _id : req.userId
    },req.body)
    return res.status(200).json({
        msg : "updated"
    })
    
})

router.get("/bulk",authMiddleware ,async function(req,res){
    const filter = req.query.filter || "";
    const insaan = await Users.find({
        $or : [{
            firstname : { "$regex" : filter}
        },{
            lastname : {"$regex" : filter}
        }]
    })
    res.status(200).json({
        Users : insaan.map(function(t){
            return {
                username : t.username,
                firstname : t.firstname,
                lastname : t.lastname ,
                _id : t._id
            }
        })
    })
})
module.exports = router;