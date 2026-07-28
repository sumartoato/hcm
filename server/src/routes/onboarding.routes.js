const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const {
  OnboardingProgram, OnboardingTask, EmployeeOnboarding, EmployeeOnboardingTask, Employee,
} = require('../models');

router.use('/programs', buildCrudRouter(OnboardingProgram, { searchFields: ['name'], writeRoles: ['Admin', 'HR'] }));
router.use('/tasks', buildCrudRouter(OnboardingTask, {
  include: [{ model: OnboardingProgram }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/employee-onboarding', buildCrudRouter(EmployeeOnboarding, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: OnboardingProgram }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/employee-onboarding-tasks', buildCrudRouter(EmployeeOnboardingTask, {
  include: [{ model: OnboardingTask }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
