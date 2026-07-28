const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { EmployeeSalary, Employee } = require('../models');
const ctrl = require('../controllers/payroll.controller');

router.use(authenticate);

router.get('/runs', ctrl.listRuns);
router.post('/runs/generate', authorize('Admin', 'HR'), ctrl.generateRun);
router.get('/payslips', ctrl.listPayslips);

router.use('/salaries', buildCrudRouter(EmployeeSalary, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
