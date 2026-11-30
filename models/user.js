var mongoose = require('mongoose');

var userSchema = mongoose.Schema({
    providerId: String,
    provider: String,
    displayName: String
}, {
    collection: "users"

});

userSchema.index({provider: 1, providerId: 1}, {unique: true});

module.exports = mongoose.model('user', userSchema);