const express = require('express');
const passport = require('passport');
const router = express.Router();

// Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/' }), (req, res) => {
  // send user to client app
  res.redirect(process.env.CLIENT_ORIGIN + '/?auth=success');
});

// GitHub
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get('/github/callback', passport.authenticate('github', { failureRedirect: '/' }), (req, res) => {
  res.redirect(process.env.CLIENT_ORIGIN + '/?auth=success');
});

// Facebook
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback', passport.authenticate('facebook', { failureRedirect: '/' }), (req, res) => {
  res.redirect(process.env.CLIENT_ORIGIN + '/?auth=success');
});

// Logout
router.get('/logout', (req, res) => {
  req.logout(() => {});
  req.session.destroy(() => res.clearCookie('connect.sid').json({ ok: true }));
});

module.exports = router;
