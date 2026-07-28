const { Op } = require('sequelize');
const { AttendanceRecord, Employee } = require('../models');

function todayDateOnly() {
  return new Date().toISOString().slice(0, 10);
}

function timeNow() {
  return new Date().toTimeString().slice(0, 8);
}

async function list(req, res, next) {
  try {
    const { employeeId, startDate, endDate, page = 1, pageSize = 20 } = req.query;
    const where = {};
    if (employeeId) where.employeeId = employeeId;
    if (startDate && endDate) where.date = { [Op.between]: [startDate, endDate] };

    const limit = Math.min(parseInt(pageSize, 10) || 20, 100);
    const offset = (Math.max(parseInt(page, 10) || 1, 1) - 1) * limit;

    const { rows, count } = await AttendanceRecord.findAndCountAll({
      where,
      include: [{ model: Employee, attributes: ['id', 'firstName', 'lastName', 'employeeNumber'] }],
      order: [['date', 'DESC']],
      limit,
      offset,
    });
    res.json({ data: rows, total: count, page: Number(page), pageSize: limit });
  } catch (err) { next(err); }
}

async function clockIn(req, res, next) {
  try {
    const employeeId = req.body.employeeId || req.user.employeeId;
    if (!employeeId) return res.status(400).json({ message: 'employeeId is required' });
    const date = todayDateOnly();

    let record = await AttendanceRecord.findOne({ where: { employeeId, date } });
    if (record && record.clockIn) {
      return res.status(400).json({ message: 'Already clocked in today' });
    }
    if (!record) {
      record = await AttendanceRecord.create({ employeeId, date, clockIn: timeNow(), status: 'present' });
    } else {
      record.clockIn = timeNow();
      await record.save();
    }
    res.json(record);
  } catch (err) { next(err); }
}

async function clockOut(req, res, next) {
  try {
    const employeeId = req.body.employeeId || req.user.employeeId;
    if (!employeeId) return res.status(400).json({ message: 'employeeId is required' });
    const date = todayDateOnly();

    const record = await AttendanceRecord.findOne({ where: { employeeId, date } });
    if (!record || !record.clockIn) {
      return res.status(400).json({ message: 'No clock-in record found for today' });
    }
    record.clockOut = timeNow();
    const [inH, inM] = record.clockIn.split(':').map(Number);
    const [outH, outM] = record.clockOut.split(':').map(Number);
    record.workHours = Math.max(0, ((outH * 60 + outM) - (inH * 60 + inM)) / 60).toFixed(2);
    await record.save();
    res.json(record);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const record = await AttendanceRecord.create(req.body);
    res.status(201).json(record);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const record = await AttendanceRecord.findByPk(req.params.id);
    if (!record) return res.status(404).json({ message: 'Not found' });
    await record.update(req.body);
    res.json(record);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const record = await AttendanceRecord.findByPk(req.params.id);
    if (!record) return res.status(404).json({ message: 'Not found' });
    await record.destroy();
    res.status(204).end();
  } catch (err) { next(err); }
}

module.exports = { list, clockIn, clockOut, create, update, remove };
