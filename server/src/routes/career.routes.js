const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { CareerPath, SuccessionPlan, Position, Employee } = require('../models');

router.use('/paths', buildCrudRouter(CareerPath, {
  include: [{ model: Position, as: 'fromPosition' }, { model: Position, as: 'toPosition' }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/succession-plans', buildCrudRouter(SuccessionPlan, {
  include: [{ model: Position }, { model: Employee }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
