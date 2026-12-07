  const express = require("express");
  const router = express.Router();
  const catchAsync = require("../utils/catchAsync");
  const User = require("../models/user");
  const users = require("../controllers/users");
  const passport = require("passport");
  const { storeReturnTo, isLoggedIn } = require("../middleware");

  router
    .route("/register")
    .get(users.renderRegister)
    .post(catchAsync(users.register));

  router
    .route("/login")
    .get(users.renderLogin)
    .post(
      storeReturnTo,
      passport.authenticate("local", {
        failureFlash: true,
        failureRedirect: "/login",
      }),
      users.login,
    );

  router.post("/toggle-dark-mode", isLoggedIn, catchAsync(async (req, res, next) => {
    try {
      const user = await User.findById(req.user._id);
      user.darkMode = !user.darkMode;
      await user.save();

      res.redirect(req.get("Referrer") || "/campgrounds");
    } catch (err) {
      next(err);
    }
  }));

  router.get("/logout", users.logout);
  // Start GitHub OAuth login
  router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] }));

  // Handle GitHub OAuth callback
  router.get(
    '/auth/github/callback',
    storeReturnTo,
    passport.authenticate('github', {
      failureFlash: true,
      failureRedirect: '/login',
    }),
    (req, res) => {
      req.flash('success', 'Welcome back!');
      const redirectUrl = res.locals.returnTo || '/campgrounds';
      res.redirect(redirectUrl);
    }
  );



  module.exports = router;
