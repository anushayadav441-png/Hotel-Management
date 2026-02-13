const express = require('express');
const router = express.Router();

const Room = require('../models/room.js');



router.get('/getallrooms', async (req, res) => {

    console.log("Request received for getallrooms");
    try {
        const rooms = await Room.find({});
        console.log(`Rooms fetched successfully: ${rooms.length} rooms found`);
        res.send(rooms);
    } catch (error) {
        console.error("Error fetching rooms detail:", error.message);
        console.error(error.stack);
        return res.status(500).json({ message: error.message || "Something went wrong" });
    }


});

module.exports = router;