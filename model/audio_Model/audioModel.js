const mongoose = require("mongoose");

const audioSchema = new mongoose.Schema({
    Name: {     
        type: String,
        required: true,
    },
    Image: {
        type: String,
        required: true,
    },
    Desc: {
        type: String,
        required: true, 
    }
});

const Audio = mongoose.model("Audio", audioSchema);
module.exports = Audio;
