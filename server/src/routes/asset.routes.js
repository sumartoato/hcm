const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { Asset, AssetAssignment, Employee } = require('../models');

router.use('/assets', buildCrudRouter(Asset, { searchFields: ['assetCode', 'name', 'category'], writeRoles: ['Admin', 'HR'] }));
router.use('/assignments', buildCrudRouter(AssetAssignment, {
  include: [{ model: Asset }, { model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
