// route vala
const express = require("express");
const router = express.Router();
const userkiroute = require("./user.js");
const acckiroute = require("./account.js");
router.use("/user" , userkiroute);
router.use("/account",acckiroute);
module.exports = router;