const mongoose = require("mongoose");

const postsSchema = new mongoose.Schema({
    name: String,
    content: String
});

module.exports = mongoose.model("Posts", postsSchema);
