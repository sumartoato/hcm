const { PayrollRun, Payslip, EmployeeSalary, Employee } = require('../models');
const { Op } = require('sequelize');

async function listRuns(req, res, next) {
  try {
    const runs = await PayrollRun.findAll({ order: [['periodYear', 'DESC'], ['periodMonth', 'DESC']] });
    res.json(runs);
  } catch (err) { next(err); }
}

async function generateRun(req, res, next) {
  try {
    const { periodMonth, periodYear } = req.body;
    if (!periodMonth || !periodYear) {
      return res.status(400).json({ message: 'periodMonth and periodYear are required' });
    }

    const existing = await PayrollRun.findOne({ where: { periodMonth, periodYear } });
    if (existing) return res.status(400).json({ message: 'Payroll run for this period already exists' });

    const run = await PayrollRun.create({ periodMonth, periodYear, status: 'processed', processedDate: new Date() });

    const employees = await Employee.findAll({ where: { status: 'active' } });

    for (const employee of employees) {
      const salary = await EmployeeSalary.findOne({
        where: { employeeId: employee.id },
        order: [['effectiveDate', 'DESC']],
      });
      const basicSalary = salary ? Number(salary.basicSalary) : 0;
      if (basicSalary <= 0) continue;

      const bpjsDeduction = Math.round(basicSalary * 0.02);
      const taxDeduction = Math.round(basicSalary * 0.03);
      const totalDeductions = bpjsDeduction + taxDeduction;
      const totalEarnings = basicSalary;
      const netSalary = totalEarnings - totalDeductions;

      await Payslip.create({
        payrollRunId: run.id,
        employeeId: employee.id,
        basicSalary,
        totalEarnings,
        totalDeductions,
        netSalary,
        details: {
          earnings: [{ name: 'Basic Salary', amount: basicSalary }],
          deductions: [
            { name: 'BPJS Employee Contribution (2%)', amount: bpjsDeduction },
            { name: 'PPh21 Estimate (3%)', amount: taxDeduction },
          ],
        },
      });
    }

    res.status(201).json(run);
  } catch (err) { next(err); }
}

async function listPayslips(req, res, next) {
  try {
    const { payrollRunId, employeeId } = req.query;
    const where = {};
    if (payrollRunId) where.payrollRunId = payrollRunId;
    if (employeeId) where.employeeId = employeeId;

    const payslips = await Payslip.findAll({
      where,
      include: [
        { model: Employee, attributes: ['id', 'firstName', 'lastName', 'employeeNumber'] },
        { model: PayrollRun },
      ],
      order: [['id', 'DESC']],
    });
    res.json(payslips);
  } catch (err) { next(err); }
}

module.exports = { listRuns, generateRun, listPayslips };
