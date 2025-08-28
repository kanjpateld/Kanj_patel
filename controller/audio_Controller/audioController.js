const Audio = require("../../model/audio_Model/audioModel");

// Add new audio
const addAudio = async (req, res) => {
  try {
    const { Name, Image, Desc } = req.body;
    if (!Name || !Image || !Desc) {
      return res.status(400).json({ message: "All fields are required" });
    }   

    const audio = new Audio({ Name, Image, Desc });
    await audio.save();

    return res.status(201).json({ message: "Audio added successfully", data: audio });
  } catch (err) {  
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }   
};

// Get all audios
const getAudio = async (req, res) => {
  try {
    const audios = await Audio.find();
    return res.status(200).json(audios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};   

// Update audio
const updateAudio = async (req, res) => {
  try {
    const { id } = req.query;
    const updateData = await Audio.findByIdAndUpdate(id, req.body, { new: true });

    if (!updateData) {
      return res.status(404).json({ message: "Audio not found" });
    }

    return res.status(200).json({ message: "Audio updated successfully", data: updateData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};   

// Delete audio
const deleteAudio = async (req, res) => {
  try {
    const { id } = req.query;
    const audio = await Audio.findByIdAndDelete(id);

    if (!audio) {
      return res.status(404).json({ message: "Audio not found" });
    }

    return res.status(200).json({ message: "Audio deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  addAudio,
  getAudio,
  updateAudio,
  deleteAudio,
};
