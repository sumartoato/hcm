const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Resignation, ExitInterview, ClearanceChecklist, Employee } = require('../models');

router.use('/resignations', buildCrudRouter(Resignation, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/exit-interviews', buildCrudRouter(ExitInterview, {
  include: [{ model: Resignation }],
  writeRoles: ['Admin', 'HR'],
}));
router.use('/clearance', buildCrudRouter(ClearanceChecklist, {
  include: [{ model: Resignation }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
