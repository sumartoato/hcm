module.exports = (sequelize, DataTypes) => {
  const Resignation = sequelize.define('Resignation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    resignationDate: DataTypes.DATEONLY,
    lastWorkingDate: DataTypes.DATEONLY,
    reason: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
    approvedBy: DataTypes.INTEGER,
  }, { tableName: 'resignations' });

  const ExitInterview = sequelize.define('ExitInterview', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    resignationId: { type: DataTypes.INTEGER, allowNull: false },
    conductedBy: DataTypes.INTEGER,
    notes: DataTypes.TEXT,
    date: DataTypes.DATEONLY,
  }, { tableName: 'exit_interviews' });

  const ClearanceChecklist = sequelize.define('ClearanceChecklist', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    resignationId: { type: DataTypes.INTEGER, allowNull: false },
    item: { type: DataTypes.STRING(150), allowNull: false },
    status: { type: DataTypes.ENUM('pending', 'cleared'), defaultValue: 'pending' },
    checkedBy: DataTypes.INTEGER,
  }, { tableName: 'clearance_checklist' });

  return { Resignation, ExitInterview, ClearanceChecklist };
};
