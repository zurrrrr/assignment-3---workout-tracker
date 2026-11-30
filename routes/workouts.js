//CRUD OPERATION

var express = require('express');
var router = express.Router();

var Workout = require('../models/workout');

router.get('/', async (req, res, next) => {
  try {
    // Retrieves all the data recorded in MongoDb 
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

// Displays the form to add a new workout
router.get('/add', requireAuth, async (req, res, next) => {
  try {
    res.render('workouts/add', {
        title: 'Add Workout'
    });
  }
  catch (error) {
    next(error);
  }
});

// Collects user input and creates a new record
router.post('/add', requireAuth, async (req, res, next) => {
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

// Retrieves the selected workout 
router.get('/edit/:id', requireAuth, async (req, res, next) => {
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

// Updates the selected workout with new information the user provides
router.post('/edit/:id', requireAuth, async (req, res, next) => {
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

  router.post('/delete/:id', requireAuth, async (req, res, next) => {
    try {
      let id = req.params.id;
      // Deletes the workout requested by the user
      await Workout.deleteOne({ _id: id });
      res.redirect('/workouts');
    }
    catch (error) {
      next(error);
    }
});

function requireAuth(req,res,next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/auth/login');
}

module.exports = router;