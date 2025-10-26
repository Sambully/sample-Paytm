const express = require("express");
const { authMiddleware } = require("../middleware");
const { Account, Users } = require("../db");
const { default: mongoose } = require("mongoose");
const router = express.Router();

router.get("/balance",authMiddleware , async (req,res)=>{
    const ammount = await Account.findOne({
        userId : req.userId
    })
    if(!ammount){
        res.json({
            msg: " acc not found "
        })
        return ;
    }
    res.status(200).json({
        balance : ammount.balance,
    })
})

router.post("/transfer",authMiddleware , async (req,res)=>{
    const session = await mongoose.startSession();
    session.startTransaction();
    const {ammount , to} = req.body;
    const account = await Account.findOne({
        userId : req.userId
    }).session(session);

    if(!account || account.balance < ammount){
        await session.abortTransaction();
        return res.json({
            msg : " invalid , wrong with something or invalid amount"
        });
    }

    const toacc = await Account.findOne({userId : to}).session(session);
    if(!toacc){
        await session.abortTransaction();
        return res.status(400).json({
            msg : "no user found"
        });
    }
await Account.updateOne({
    userId : req.userId
},{
    $inc : {balance : -ammount}
}).session(session);
await Account.updateOne({
    userId : to
},{
    $inc : {balance : ammount}
}).session(session);

await session.commitTransaction();
res.status(200).json({
    msg:"transiction completed"
})

})


module.exports = router;