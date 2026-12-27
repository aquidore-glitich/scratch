

const express = require('express');
const router = express.Router();

router.get("/", function(req, res) {
    res.send("User routes");
});

module.exports = router;