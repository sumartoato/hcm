module.exports = (sequelize, DataTypes) => {
  const AttendanceRecord = sequelize.define('AttendanceRecord', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    clockIn: DataTypes.TIME,
    clockOut: DataTypes.TIME,
    status: { type: DataTypes.ENUM('present', 'late', 'absent', 'leave', 'holiday'), defaultValue: 'present' },
    workHours: { type: DataTypes.DECIMAL(4, 2), defaultValue: 0 },
    notes: DataTypes.STRING(255),
    location: DataTypes.STRING(150),
  }, { tableName: 'attendance_records', indexes: [{ unique: true, fields: ['employee_id', 'date'] }] });

  return { AttendanceRecord };
};
