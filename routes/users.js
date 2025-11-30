const express = require("express");
const router = express.Router();
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware");
const userController = require("../controller/user");

// signup 
router.get("/signup", userController.renderSignupPage)

router.post("/signup", userController.signup)

// login 
router.get("/login",userController.renderLoginPage)

router.post("/login",saveRedirectUrl, passport.authenticate('local', { failureRedirect: '/login' , failureFlash : true}) , userController.login)

//logout 
router.get("/logout" , userController.logout)


module.exports = router;