const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Incident, SafetyTraining, SafetyInspection, Employee } = require('../models');

router.use('/incidents', buildCrudRouter(Incident, {
  include: [{ model: Employee, as: 'reporter', attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: [],
}));
router.use('/trainings', buildCrudRouter(SafetyTraining, { searchFields: ['title'], writeRoles: ['Admin', 'HR'] }));
router.use('/inspections', buildCrudRouter(SafetyInspection, { writeRoles: ['Admin', 'HR'] }));

module.exports = router;
