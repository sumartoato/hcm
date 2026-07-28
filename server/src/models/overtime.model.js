module.exports = (sequelize, DataTypes) => {
  const OvertimeRequest = sequelize.define('OvertimeRequest', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    startTime: DataTypes.TIME,
    endTime: DataTypes.TIME,
    totalHours: { type: DataTypes.DECIMAL(4, 2), defaultValue: 0 },
    reason: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
    approvedBy: DataTypes.INTEGER,
  }, { tableName: 'overtime_requests' });

  return { OvertimeRequest };
};
