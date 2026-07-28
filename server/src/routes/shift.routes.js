const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Shift, ShiftSchedule, Employee } = require('../models');

router.use('/shifts', buildCrudRouter(Shift, { searchFields: ['name'], writeRoles: ['Admin', 'HR'] }));
router.use('/schedules', buildCrudRouter(ShiftSchedule, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: Shift }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
