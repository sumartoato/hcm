const express = require('express');
const router = express.Router();
const buildCrudRouter = require('../utils/crudFactory');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  Employee, Department, Position, JobGrade,
  EmployeeFamily, EmployeeEducation, EmployeeDocument, EmployeeExperience,
} = require('../models');

router.use('/', buildCrudRouter(Employee, {
  include: [
    { model: Department },
    { model: Position },
    { model: JobGrade },
    { model: Employee, as: 'manager', attributes: ['id', 'firstName', 'lastName'] },
  ],
  searchFields: ['firstName', 'lastName', 'email', 'employeeNumber'],
  writeRoles: ['Admin', 'HR'],
}));

function nestedRouter(model, paramName) {
  const r = express.Router({ mergeParams: true });
  r.use(authenticate);

  r.get('/', async (req, res, next) => {
    try {
      const records = await model.findAll({ where: { employeeId: req.params.employeeId } });
      res.json(records);
    } catch (err) { next(err); }
  });

  r.post('/', authorize('Admin', 'HR'), async (req, res, next) => {
    try {
      const record = await model.create({ ...req.body, employeeId: req.params.employeeId });
      res.status(201).json(record);
    } catch (err) { next(err); }
  });

  r.put('/:recordId', authorize('Admin', 'HR'), async (req, res, next) => {
    try {
      const record = await model.findOne({ where: { id: req.params.recordId, employeeId: req.params.employeeId } });
      if (!record) return res.status(404).json({ message: 'Not found' });
      await record.update(req.body);
      res.json(record);
    } catch (err) { next(err); }
  });

  r.delete('/:recordId', authorize('Admin', 'HR'), async (req, res, next) => {
    try {
      const record = await model.findOne({ where: { id: req.params.recordId, employeeId: req.params.employeeId } });
      if (!record) return res.status(404).json({ message: 'Not found' });
      await record.destroy();
      res.status(204).end();
    } catch (err) { next(err); }
  });

  return r;
}

router.use('/:employeeId/family', nestedRouter(EmployeeFamily, 'employeeId'));
router.use('/:employeeId/education', nestedRouter(EmployeeEducation, 'employeeId'));
router.use('/:employeeId/documents', nestedRouter(EmployeeDocument, 'employeeId'));
router.use('/:employeeId/experience', nestedRouter(EmployeeExperience, 'employeeId'));

module.exports = router;
