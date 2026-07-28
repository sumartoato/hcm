const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { InsurancePlan, EmployeeInsurance, MedicalClaim, Employee } = require('../models');

router.use('/plans', buildCrudRouter(InsurancePlan, { searchFields: ['name', 'provider'], writeRoles: ['Admin', 'HR'] }));
router.use('/enrollments', buildCrudRouter(EmployeeInsurance, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: InsurancePlan }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/claims', buildCrudRouter(MedicalClaim, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: [],
}));

module.exports = router;
