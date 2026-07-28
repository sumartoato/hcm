const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Course, CourseEnrollment, Employee } = require('../models');

router.use('/courses', buildCrudRouter(Course, { searchFields: ['title', 'category'], writeRoles: ['Admin', 'HR'] }));
router.use('/enrollments', buildCrudRouter(CourseEnrollment, {
  include: [{ model: Course }, { model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: [],
}));

module.exports = router;
