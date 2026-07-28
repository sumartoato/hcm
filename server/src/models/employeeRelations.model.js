module.exports = (sequelize, DataTypes) => {
  const ERCase = sequelize.define('ERCase', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    caseType: { type: DataTypes.ENUM('grievance', 'disciplinary', 'counseling', 'other'), defaultValue: 'other' },
    description: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('open', 'in_progress', 'closed'), defaultValue: 'open' },
    openedDate: DataTypes.DATEONLY,
    closedDate: DataTypes.DATEONLY,
    handledBy: DataTypes.INTEGER,
  }, { tableName: 'er_cases' });

  return { ERCase };
};
