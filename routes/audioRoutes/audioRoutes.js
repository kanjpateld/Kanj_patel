const express = require('express');
const router = express.Router();
const audioController = require('../../controller/audio_Controller/audioController');
const authMiddelware = require('../../middelware/authMiddelware');

// Routes
router.post('/addAudio', authMiddelware, audioController.addAudio);
router.get('/getAudio', authMiddelware, audioController.getAudio);
router.put('/updateAudio', authMiddelware, audioController.updateAudio);
router.delete('/deleteAudio', authMiddelware, audioController.deleteAudio);

module.exports = router;
