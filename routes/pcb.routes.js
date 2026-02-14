const express = require('express');
const router = express.Router();
const pcbController = require('../controller/pcb.controller');
const componentController = require('../controller/component.controller');

router.post('/', pcbController.addPCB);



module.exports = router;
