module.exports = (sequelize, DataTypes) => {
  const Competency = sequelize.define('Competency', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    category: DataTypes.STRING(100),
    description: DataTypes.TEXT,
  }, { tableName: 'competencies' });

  const EmployeeCompetency = sequelize.define('EmployeeCompetency', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    competencyId: { type: DataTypes.INTEGER, allowNull: false },
    level: { type: DataTypes.INTEGER, defaultValue: 1 },
    assessedDate: DataTypes.DATEONLY,
    assessorId: DataTypes.INTEGER,
  }, { tableName: 'employee_competencies' });

  return { Competency, EmployeeCompetency };
};
