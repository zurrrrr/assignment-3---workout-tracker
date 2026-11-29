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

router.get('/add', async (req, res, next) => {
  try {
    res.render('workouts/add', {
        title: 'Add Workout'
    });
  }
  catch (error) {
    next(error);
  }
});

router.post('/add', async (req, res, next) => {
  try {
    let newWorkout = new Workout({
      exercise: req.body.exercise,
      muscleGroup: req.body.muscleGroup,
      sets: req.body.sets,
      reps: req.body.reps,
      weight: req.body.weight,
      date: req.body.date
    });
    await Workout.create(newWorkout);
    res.redirect('/workouts');
  }
  catch (error) {
    next(error);
  }
});

router.get('/edit/:id', async (req, res, next) => {
  try {
    let id = req.params.id;
    let workout = await Workout.findById(id);

    res.render('workouts/edit', {
        title: 'Edit Workout',
        workout: workout
    });
  }
  catch (error) {
    next(error);
  }
});

router.post('/edit/:id', async (req, res, next) => {
  try {
    let id= req.params.id;

    let updatedWorkout ={
      exercise: req.body.exercise,
      muscleGroup: req.body.muscleGroup,
      sets: req.body.sets,
      reps: req.body.reps,
      weight: req.body.weight,
      date: req.body.date
    };
    await Workout.findByIdAndUpdate(id, updatedWorkout, {
      runValidators: true
    });
    res.redirect('/workouts');
  }
  catch (error) {
    next(error);
  }
});

  router.post('/delete/:id', async (req, res, next) => {
    try {
      let id = req.params.id;
      await Workout.deleteOne({ _id: id });
      res.redirect('/workouts');
    }
    catch (error) {
      next(error);
    }
});

module.exports = router;