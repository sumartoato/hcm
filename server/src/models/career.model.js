module.exports = (sequelize, DataTypes) => {
  const CareerPath = sequelize.define('CareerPath', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    positionId: { type: DataTypes.INTEGER, allowNull: false },
    nextPositionId: { type: DataTypes.INTEGER, allowNull: false },
    requirements: DataTypes.TEXT,
  }, { tableName: 'career_paths' });

  const SuccessionPlan = sequelize.define('SuccessionPlan', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    positionId: { type: DataTypes.INTEGER, allowNull: false },
    candidateEmployeeId: { type: DataTypes.INTEGER, allowNull: false },
    readiness: { type: DataTypes.ENUM('ready_now', '1_year', '2_3_years'), defaultValue: '1_year' },
    notes: DataTypes.TEXT,
  }, { tableName: 'succession_plans' });

  return { CareerPath, SuccessionPlan };
};
