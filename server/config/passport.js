const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const User = require('../models/User');

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  try {
    const u = await User.findById(id).lean();
    done(null, u);
  } catch (err) { done(err); }
});

// Helper: find or create
async function findOrCreate(profile, provider) {
  const filter = { providerId: profile.id, provider };
  let user = await User.findOne(filter);
  if (!user) {
    user = await User.create({
      provider,
      providerId: profile.id,
      name: profile.displayName || profile.username || profile.emails?.[0]?.value,
      email: profile.emails?.[0]?.value
    });
  }
  return user;
}

if (process.env.GOOGLE_CLIENT_ID) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
  }, async (accessToken, refreshToken, profile, done) => {
    try { done(null, await findOrCreate(profile, 'google')); }
    catch (err) { done(err); }
  }));
}

if (process.env.GITHUB_CLIENT_ID) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL
  }, async (accessToken, refreshToken, profile, done) => {
    try { done(null, await findOrCreate(profile, 'github')); }
    catch (err) { done(err); }
  }));
}

if (process.env.FACEBOOK_CLIENT_ID) {
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    callbackURL: process.env.FACEBOOK_CALLBACK_URL,
    profileFields: ['id', 'displayName', 'emails']
  }, async (accessToken, refreshToken, profile, done) => {
    try { done(null, await findOrCreate(profile, 'facebook')); }
    catch (err) { done(err); }
  }));
}
