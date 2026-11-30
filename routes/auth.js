var express = require('express');
var router = express.Router();
var passport = require('passport');

router.get('/login', (req,res) => {
    res.render('authentication/login', {
        title: 'Login'
    });
});

router.get('/google', passport.authenticate('google', {
    scope: ['profile']
}));

router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login'
    }),
    (req,res) => {
        res.redirect('/workouts');
    }
);

router.get ('/github', passport.authenticate('github'));

router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login'
    }),
    (req,res) => {
        res.redirect('/workouts');
    }
);

router.post ('/logout', (req,res,next) => {
    req.logout((error) => {
        if(error) {
            return next(error);
        }
        res.redirect('/');

    });
});

module.exports = router;
