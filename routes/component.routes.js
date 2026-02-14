const express = require('express');
const router = express.Router();
const componentController = require('../controller/component.controller');
console.log(componentController);

router.post('/', componentController.addComponent);
router.get('/', componentController.getComponents);
router.put('/:id', componentController.updateComponent);

module.exports = router;
