var express = require('express');
var router = express.Router();

var Workout = require('../models/workout');

router.get('/', async (req, res, next) => {
  try {
    const workouts = await Workout.find();

    res.render('workouts/list', {
        title: 'Workouts',
        workoutList: workouts
    });
  }
    catch (error) {
        next(error);
    }
});
module.exports = router;