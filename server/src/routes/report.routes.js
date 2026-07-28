const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const { fn, col } = require('sequelize');
const { Employee, Department, LeaveRequest, LeaveType } = require('../models');

router.use(authenticate);

router.get('/headcount-by-department', async (req, res, next) => {
  try {
    const rows = await Employee.findAll({
      attributes: ['departmentId', [fn('COUNT', col('Employee.id')), 'count']],
      include: [{ model: Department, attributes: ['name'] }],
      group: ['departmentId', 'Department.id'],
      raw: true,
    });
    res.json(rows.map((r) => ({ department: r['Department.name'] || 'Unassigned', count: Number(r.count) })));
  } catch (err) { next(err); }
});

router.get('/headcount-by-status', async (req, res, next) => {
  try {
    const rows = await Employee.findAll({
      attributes: ['employmentStatus', [fn('COUNT', col('id')), 'count']],
      group: ['employmentStatus'],
      raw: true,
    });
    res.json(rows.map((r) => ({ status: r.employmentStatus, count: Number(r.count) })));
  } catch (err) { next(err); }
});

router.get('/gender-distribution', async (req, res, next) => {
  try {
    const rows = await Employee.findAll({
      attributes: ['gender', [fn('COUNT', col('id')), 'count']],
      group: ['gender'],
      raw: true,
    });
    res.json(rows.map((r) => ({ gender: r.gender, count: Number(r.count) })));
  } catch (err) { next(err); }
});

router.get('/leave-by-type', async (req, res, next) => {
  try {
    const rows = await LeaveRequest.findAll({
      attributes: ['leaveTypeId', [fn('COUNT', col('LeaveRequest.id')), 'count']],
      include: [{ model: LeaveType, attributes: ['name'] }],
      where: { status: 'approved' },
      group: ['leaveTypeId', 'LeaveType.id'],
      raw: true,
    });
    res.json(rows.map((r) => ({ leaveType: r['LeaveType.name'], count: Number(r.count) })));
  } catch (err) { next(err); }
});

module.exports = router;
