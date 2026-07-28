const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Company, Department, Position, JobGrade } = require('../models');

router.use('/companies', buildCrudRouter(Company, { searchFields: ['name', 'code'], writeRoles: ['Admin', 'HR'] }));
router.use('/departments', buildCrudRouter(Department, {
  include: [{ model: Department, as: 'parent' }, { model: Company }],
  searchFields: ['name', 'code'],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/positions', buildCrudRouter(Position, {
  include: [{ model: Department }],
  searchFields: ['name', 'code'],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/grades', buildCrudRouter(JobGrade, { searchFields: ['name', 'code'], writeRoles: ['Admin', 'HR'] }));

module.exports = router;
