module.exports = (sequelize, DataTypes) => {
  const Shift = sequelize.define('Shift', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(50), allowNull: false },
    startTime: { type: DataTypes.TIME, allowNull: false },
    endTime: { type: DataTypes.TIME, allowNull: false },
    breakDuration: { type: DataTypes.INTEGER, defaultValue: 60 },
    isNightShift: { type: DataTypes.BOOLEAN, defaultValue: false },
  }, { tableName: 'shifts' });

  const ShiftSchedule = sequelize.define('ShiftSchedule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    shiftId: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
  }, { tableName: 'shift_schedules' });

  return { Shift, ShiftSchedule };
};
