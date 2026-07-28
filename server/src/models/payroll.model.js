module.exports = (sequelize, DataTypes) => {
  const PayrollComponent = sequelize.define('PayrollComponent', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    type: { type: DataTypes.ENUM('earning', 'deduction'), allowNull: false },
    isTaxable: { type: DataTypes.BOOLEAN, defaultValue: true },
  }, { tableName: 'payroll_components' });

  const EmployeeSalary = sequelize.define('EmployeeSalary', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    basicSalary: { type: DataTypes.DECIMAL(15, 2), allowNull: false, defaultValue: 0 },
    effectiveDate: DataTypes.DATEONLY,
  }, { tableName: 'employee_salaries' });

  const PayrollRun = sequelize.define('PayrollRun', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    periodMonth: { type: DataTypes.INTEGER, allowNull: false },
    periodYear: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('draft', 'processed', 'paid'), defaultValue: 'draft' },
    processedDate: DataTypes.DATE,
  }, { tableName: 'payroll_runs' });

  const Payslip = sequelize.define('Payslip', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    payrollRunId: { type: DataTypes.INTEGER, allowNull: false },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    basicSalary: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    totalEarnings: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    totalDeductions: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    netSalary: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    details: { type: DataTypes.JSON },
  }, { tableName: 'payslips' });

  return { PayrollComponent, EmployeeSalary, PayrollRun, Payslip };
};
