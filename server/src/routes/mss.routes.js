const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  Employee, Department, Position, LeaveRequest, LeaveType, OvertimeRequest,
} = require('../models');

router.use(authenticate);
router.use(authorize('Manager', 'Admin', 'HR'));

router.get('/team', async (req, res, next) => {
  try {
    const managerId = req.user.employeeId;
    const team = await Employee.findAll({
      where: { managerId },
      include: [{ model: Department }, { model: Position }],
    });
    res.json(team);
  } catch (err) { next(err); }
});

router.get('/team/leave-requests', async (req, res, next) => {
  try {
    const managerId = req.user.employeeId;
    const team = await Employee.findAll({ where: { managerId }, attributes: ['id'] });
    const teamIds = team.map((e) => e.id);
    const requests = await LeaveRequest.findAll({
      where: { employeeId: teamIds },
      include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }, { model: LeaveType }],
      order: [['id', 'DESC']],
    });
    res.json(requests);
  } catch (err) { next(err); }
});

router.get('/team/overtime-requests', async (req, res, next) => {
  try {
    const managerId = req.user.employeeId;
    const team = await Employee.findAll({ where: { managerId }, attributes: ['id'] });
    const teamIds = team.map((e) => e.id);
    const requests = await OvertimeRequest.findAll({
      where: { employeeId: teamIds },
      include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName'] }],
      order: [['id', 'DESC']],
    });
    res.json(requests);
  } catch (err) { next(err); }
});

module.exports = router;
