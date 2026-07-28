const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Competency, EmployeeCompetency, Employee } = require('../models');

router.use('/competencies', buildCrudRouter(Competency, { searchFields: ['name', 'category'], writeRoles: ['Admin', 'HR'] }));
router.use('/employee-competencies', buildCrudRouter(EmployeeCompetency, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: Competency }],
  writeRoles: ['Admin', 'HR', 'Manager'],
}));

module.exports = router;
