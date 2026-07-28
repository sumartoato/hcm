module.exports = (sequelize, DataTypes) => {
  const Contract = sequelize.define('Contract', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    contractType: { type: DataTypes.ENUM('PKWT', 'PKWTT', 'internship', 'other'), defaultValue: 'PKWT' },
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
    status: { type: DataTypes.ENUM('active', 'expired', 'terminated'), defaultValue: 'active' },
    filePath: DataTypes.STRING(255),
    notes: DataTypes.TEXT,
  }, { tableName: 'contracts' });

  return { Contract };
};
