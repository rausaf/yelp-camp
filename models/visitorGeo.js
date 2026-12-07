const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const visitorGeoSchema = new Schema({
    ip: String,
    country: String,
    user: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    visitedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("VisitorGeo", visitorGeoSchema);
