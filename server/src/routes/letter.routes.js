const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { LetterTemplate, GeneratedLetter, Employee } = require('../models');

router.use('/templates', buildCrudRouter(LetterTemplate, { searchFields: ['name', 'category'], writeRoles: ['Admin', 'HR'] }));
router.use('/generated', buildCrudRouter(GeneratedLetter, {
  include: [{ model: LetterTemplate }, { model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
  writeRoles: ['Admin', 'HR'],
}));

module.exports = router;
