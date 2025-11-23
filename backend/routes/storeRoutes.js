const express = require('express');
const { getAllStores, submitRating } = require('../controllers/storeController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', getAllStores);
router.post('/rating', submitRating);

module.exports = router;
