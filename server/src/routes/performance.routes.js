const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { PerformanceReviewCycle, PerformanceReview, PerformanceGoal, Employee } = require('../models');

router.use('/cycles', buildCrudRouter(PerformanceReviewCycle, { searchFields: ['name'], writeRoles: ['Admin', 'HR'] }));
router.use('/reviews', buildCrudRouter(PerformanceReview, {
  include: [
    { model: Employee, attributes: ['id', 'firstName', 'lastName'] },
    { model: PerformanceReviewCycle },
  ],
  writeRoles: ['Admin', 'HR', 'Manager'],
}));
router.use('/goals', buildCrudRouter(PerformanceGoal, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR', 'Manager'],
}));

module.exports = router;
