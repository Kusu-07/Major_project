const express = require("express");
const router = express.Router();

const wrapSync = require("../utils/wrapSync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

router
.route("/signup")
.get( userController.renderSignupForm)
.post( wrapSync (userController.signupForm));

router
.route("/login")
.get(  userController.renderLoginForm)
.post(
    saveRedirectUrl, passport.authenticate("local", {
        failureRedirect: "/login",
         failureFlash: true,
}), 
  userController.loginForm
)

router.get("/logout", userController.logoutForm)


module.exports = router;