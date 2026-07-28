const express = require('express');
const router = express.Router();
const { authenticate } = require('../middlewares/auth.middleware');
const {
  Employee, Department, Position, JobGrade, LeaveRequest, LeaveType, LeaveBalance,
  AttendanceRecord, Payslip, PayrollRun,
} = require('../models');

router.use(authenticate);

function requireEmployee(req, res, next) {
  if (!req.user.employeeId) return res.status(400).json({ message: 'This account is not linked to an employee record' });
  next();
}

router.use(requireEmployee);

router.get('/profile', async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.user.employeeId, {
      include: [{ model: Department }, { model: Position }, { model: JobGrade }],
    });
    res.json(employee);
  } catch (err) { next(err); }
});

router.get('/leave-requests', async (req, res, next) => {
  try {
    const requests = await LeaveRequest.findAll({
      where: { employeeId: req.user.employeeId },
      include: [{ model: LeaveType }],
      order: [['id', 'DESC']],
    });
    res.json(requests);
  } catch (err) { next(err); }
});

router.get('/leave-balances', async (req, res, next) => {
  try {
    const balances = await LeaveBalance.findAll({
      where: { employeeId: req.user.employeeId },
      include: [{ model: LeaveType }],
    });
    res.json(balances);
  } catch (err) { next(err); }
});

router.get('/attendance', async (req, res, next) => {
  try {
    const records = await AttendanceRecord.findAll({
      where: { employeeId: req.user.employeeId },
      order: [['date', 'DESC']],
      limit: 60,
    });
    res.json(records);
  } catch (err) { next(err); }
});

router.get('/payslips', async (req, res, next) => {
  try {
    const payslips = await Payslip.findAll({
      where: { employeeId: req.user.employeeId },
      include: [{ model: PayrollRun }],
      order: [['id', 'DESC']],
    });
    res.json(payslips);
  } catch (err) { next(err); }
});

module.exports = router;
