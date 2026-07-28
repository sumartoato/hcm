const { LeaveRequest, LeaveBalance, LeaveType, Employee } = require('../models');

function daysBetweenInclusive(start, end) {
  const ms = new Date(end) - new Date(start);
  return Math.round(ms / (1000 * 60 * 60 * 24)) + 1;
}

async function list(req, res, next) {
  try {
    const { employeeId, status, page = 1, pageSize = 20 } = req.query;
    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (status) where.status = status;

    const limit = Math.min(parseInt(pageSize, 10) || 20, 100);
    const offset = (Math.max(parseInt(page, 10) || 1, 1) - 1) * limit;

    const { rows, count } = await LeaveRequest.findAndCountAll({
      where,
      include: [
        { model: Employee, attributes: ['id', 'firstName', 'lastName', 'employeeNumber'] },
        { model: LeaveType },
      ],
      order: [['id', 'DESC']],
      limit,
      offset,
    });
    res.json({ data: rows, total: count, page: Number(page), pageSize: limit });
  } catch (err) { next(err); }
}

async function apply(req, res, next) {
  try {
    const employeeId = req.body.employeeId || req.user.employeeId;
    const { leaveTypeId, startDate, endDate, reason } = req.body;
    if (!employeeId || !leaveTypeId || !startDate || !endDate) {
      return res.status(400).json({ message: 'employeeId, leaveTypeId, startDate, endDate are required' });
    }
    const totalDays = daysBetweenInclusive(startDate, endDate);
    const request = await LeaveRequest.create({
      employeeId, leaveTypeId, startDate, endDate, totalDays, reason, status: 'pending',
    });
    res.status(201).json(request);
  } catch (err) { next(err); }
}

async function approve(req, res, next) {
  try {
    const request = await LeaveRequest.findByPk(req.params.id);
    if (!request) return res.status(404).json({ message: 'Not found' });
    if (request.status !== 'pending') return res.status(400).json({ message: 'Request already processed' });

    request.status = 'approved';
    request.approvedBy = req.user.id;
    request.approvedDate = new Date();
    await request.save();

    const year = new Date(request.startDate).getFullYear();
    const [balance] = await LeaveBalance.findOrCreate({
      where: { employeeId: request.employeeId, leaveTypeId: request.leaveTypeId, year },
      defaults: { allocatedDays: 12, usedDays: 0 },
    });
    balance.usedDays = Number(balance.usedDays) + Number(request.totalDays);
    await balance.save();

    res.json(request);
  } catch (err) { next(err); }
}

async function reject(req, res, next) {
  try {
    const request = await LeaveRequest.findByPk(req.params.id);
    if (!request) return res.status(404).json({ message: 'Not found' });
    if (request.status !== 'pending') return res.status(400).json({ message: 'Request already processed' });

    request.status = 'rejected';
    request.approvedBy = req.user.id;
    request.approvedDate = new Date();
    await request.save();
    res.json(request);
  } catch (err) { next(err); }
}

module.exports = { list, apply, approve, reject };
