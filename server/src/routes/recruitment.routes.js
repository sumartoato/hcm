const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { JobVacancy, Candidate, InterviewSchedule, Department, Position } = require('../models');

router.use('/vacancies', buildCrudRouter(JobVacancy, {
  include: [{ model: Department }, { model: Position }],
  searchFields: ['title'],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/candidates', buildCrudRouter(Candidate, {
  include: [{ model: JobVacancy }],
  searchFields: ['fullName', 'email'],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/interviews', buildCrudRouter(InterviewSchedule, {
  include: [{ model: Candidate }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
