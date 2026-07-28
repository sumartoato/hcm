module.exports = (sequelize, DataTypes) => {
  const SystemSetting = sequelize.define('SystemSetting', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    key: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    value: DataTypes.TEXT,
  }, { tableName: 'system_settings' });

  const AuditLog = sequelize.define('AuditLog', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: DataTypes.INTEGER,
    action: { type: DataTypes.STRING(50), allowNull: false },
    module: DataTypes.STRING(50),
    entityId: DataTypes.INTEGER,
    details: DataTypes.JSON,
  }, { tableName: 'audit_logs' });

  return { SystemSetting, AuditLog };
};
