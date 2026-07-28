const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { OvertimeRequest, Employee } = require('../models');

router.use('/', buildCrudRouter(OvertimeRequest, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: [],
}));

module.exports = router;
