const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { ReimbursementCategory, ReimbursementRequest, Employee } = require('../models');

router.use('/categories', buildCrudRouter(ReimbursementCategory, { searchFields: ['name'], writeRoles: ['Admin', 'HR'] }));
router.use('/requests', buildCrudRouter(ReimbursementRequest, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: ReimbursementCategory }],
  writeRoles: [],
}));

module.exports = router;
