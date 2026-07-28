module.exports = (sequelize, DataTypes) => {
  const LeaveType = sequelize.define('LeaveType', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    code: DataTypes.STRING(20),
    maxDaysPerYear: { type: DataTypes.INTEGER, defaultValue: 12 },
    isPaid: { type: DataTypes.BOOLEAN, defaultValue: true },
  }, { tableName: 'leave_types' });

  const LeaveBalance = sequelize.define('LeaveBalance', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    leaveTypeId: { type: DataTypes.INTEGER, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    allocatedDays: { type: DataTypes.DECIMAL(5, 1), defaultValue: 0 },
    usedDays: { type: DataTypes.DECIMAL(5, 1), defaultValue: 0 },
  }, { tableName: 'leave_balances' });

  const LeaveRequest = sequelize.define('LeaveRequest', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    leaveTypeId: { type: DataTypes.INTEGER, allowNull: false },
    startDate: { type: DataTypes.DATEONLY, allowNull: false },
    endDate: { type: DataTypes.DATEONLY, allowNull: false },
    totalDays: { type: DataTypes.DECIMAL(5, 1), defaultValue: 1 },
    reason: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected', 'cancelled'), defaultValue: 'pending' },
    approvedBy: DataTypes.INTEGER,
    approvedDate: DataTypes.DATE,
  }, { tableName: 'leave_requests' });

  return { LeaveType, LeaveBalance, LeaveRequest };
};
