const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Contract, Employee } = require('../models');

router.use('/', buildCrudRouter(Contract, {
  include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
