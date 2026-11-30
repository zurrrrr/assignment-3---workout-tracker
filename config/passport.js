var passport = require('passport');
var GoogleStrategy = require('passport-google-oauth20').Strategy;
var GitHubStartegy = require('passport-github2').Strategy;
var User = require('../models/user');

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
},


async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({
            providerId: profile.id,
            provider: 'google'
        });

        if (!user) {
            user = await User.create({
                providerId: profile.id,
                provider: 'google',
                displayName: profile.displayName
            });
        }

        return done(null,user);
    }
    catch (error) {
        return done(error);
    }
})); 

passport.use(new GitHubStartegy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
},
async (accessToken, refreshToken, profile,done) => {
    try {
        let user = await User.findOne({
            providerId: profile.id,
            provider: 'github'
        });

        if(!user) {
            user = await User.create({
                providerId: profile.id,
                provider: 'github',
                displayName: profile.displayName || profile.username
            });
        }
        return done(null,user);
    }
    catch (error) {
        return done(error);
    }
}));

passport.serializeUser((user, done) => {
    done(null,user.id);
});

passport.deserializeUser(async(id,done) => {
    try{
        let user = await User.findById(id);
        done(null,user);
    }
    catch (error) {
        done(error);
    }
});