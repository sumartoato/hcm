const { Employee, Department, LeaveRequest, AttendanceRecord, JobVacancy, Candidate } = require('../models');
const { Op, fn, col } = require('sequelize');

async function summary(req, res, next) {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const [totalEmployees, activeEmployees, totalDepartments, pendingLeaves, openVacancies, todayPresent] = await Promise.all([
      Employee.count(),
      Employee.count({ where: { status: 'active' } }),
      Department.count(),
      LeaveRequest.count({ where: { status: 'pending' } }),
      JobVacancy.count({ where: { status: 'open' } }),
      AttendanceRecord.count({ where: { date: today, status: { [Op.in]: ['present', 'late'] } } }),
    ]);

    const byDepartment = await Employee.findAll({
      attributes: ['departmentId', [fn('COUNT', col('Employee.id')), 'count']],
      include: [{ model: Department, attributes: ['name'] }],
      group: ['departmentId', 'Department.id'],
      raw: true,
    });

    res.json({
      totalEmployees,
      activeEmployees,
      totalDepartments,
      pendingLeaves,
      openVacancies,
      todayPresent,
      byDepartment: byDepartment.map((r) => ({
        department: r['Department.name'] || 'Unassigned',
        count: Number(r.count),
      })),
    });
  } catch (err) { next(err); }
}

module.exports = { summary };
