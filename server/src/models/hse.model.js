module.exports = (sequelize, DataTypes) => {
  const Incident = sequelize.define('Incident', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    reportedBy: { type: DataTypes.INTEGER, allowNull: false },
    incidentDate: DataTypes.DATE,
    location: DataTypes.STRING(150),
    description: DataTypes.TEXT,
    severity: { type: DataTypes.ENUM('low', 'medium', 'high', 'critical'), defaultValue: 'low' },
    status: { type: DataTypes.ENUM('open', 'investigating', 'closed'), defaultValue: 'open' },
  }, { tableName: 'incidents' });

  const SafetyTraining = sequelize.define('SafetyTraining', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(150), allowNull: false },
    date: DataTypes.DATEONLY,
    location: DataTypes.STRING(150),
  }, { tableName: 'safety_trainings' });

  const SafetyInspection = sequelize.define('SafetyInspection', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    location: DataTypes.STRING(150),
    inspectorId: DataTypes.INTEGER,
    date: DataTypes.DATEONLY,
    findings: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('open', 'resolved'), defaultValue: 'open' },
  }, { tableName: 'safety_inspections' });

  return { Incident, SafetyTraining, SafetyInspection };
};
