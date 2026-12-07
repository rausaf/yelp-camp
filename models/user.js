const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const UserSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  darkMode: {
    type: Boolean,
    default: false,
  },
  githubId: String,
  name: String,
});

UserSchema.plugin(passportLocalMongoose.default); // update this line

module.exports = mongoose.model("User", UserSchema);
