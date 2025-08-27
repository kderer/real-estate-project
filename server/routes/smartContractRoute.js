const express = require('express');
const { callSmartContractReadFunction } = require('../controllers/smartContractController');

const router = express.Router();

router.route('/smartContract/call').post(callSmartContractReadFunction);

module.exports = router;
