//Data types and workkout schema

var mongoose = require('mongoose');

var workoutSchema = new mongoose.Schema({
    exercise: String,
    muscleGroup: String,
    sets: Number,
    reps: Number,
    weight: Number,
    date: Date
},
{
    collection: 'workouts'
});

module.exports = mongoose.model('Workout', workoutSchema);