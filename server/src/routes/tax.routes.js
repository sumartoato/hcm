const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { EmployeeTaxInfo, BpjsEnrollment, Employee } = require('../models');

router.use('/info', buildCrudRouter(EmployeeTaxInfo, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/bpjs', buildCrudRouter(BpjsEnrollment, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
