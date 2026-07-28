module.exports = (sequelize, DataTypes) => {
  const Asset = sequelize.define('Asset', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    assetCode: { type: DataTypes.STRING(30), allowNull: false, unique: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    category: DataTypes.STRING(100),
    purchaseDate: DataTypes.DATEONLY,
    purchaseCost: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    condition: { type: DataTypes.ENUM('new', 'good', 'fair', 'damaged'), defaultValue: 'new' },
    status: { type: DataTypes.ENUM('available', 'assigned', 'maintenance', 'disposed'), defaultValue: 'available' },
  }, { tableName: 'assets' });

  const AssetAssignment = sequelize.define('AssetAssignment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    assetId: { type: DataTypes.INTEGER, allowNull: false },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    assignedDate: DataTypes.DATEONLY,
    returnedDate: DataTypes.DATEONLY,
    notes: DataTypes.STRING(255),
  }, { tableName: 'asset_assignments' });

  return { Asset, AssetAssignment };
};
