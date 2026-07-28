const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { ApprovalWorkflow, ApprovalRequest, ApprovalStep } = require('../models');

router.use('/workflows', buildCrudRouter(ApprovalWorkflow, { writeRoles: ['Admin', 'HR'] }));
router.use('/requests', buildCrudRouter(ApprovalRequest, { include: [{ model: ApprovalStep }], writeRoles: [] }));
router.use('/steps', buildCrudRouter(ApprovalStep, { writeRoles: [] }));

module.exports = router;
