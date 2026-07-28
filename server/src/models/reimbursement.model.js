module.exports = (sequelize, DataTypes) => {
  const ReimbursementCategory = sequelize.define('ReimbursementCategory', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    maxAmount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  }, { tableName: 'reimbursement_categories' });

  const ReimbursementRequest = sequelize.define('ReimbursementRequest', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.DECIMAL(15, 2), allowNull: false, defaultValue: 0 },
    description: DataTypes.TEXT,
    receiptPath: DataTypes.STRING(255),
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected', 'paid'), defaultValue: 'pending' },
    submittedDate: DataTypes.DATEONLY,
    approvedBy: DataTypes.INTEGER,
    approvedDate: DataTypes.DATE,
  }, { tableName: 'reimbursement_requests' });

  return { ReimbursementCategory, ReimbursementRequest };
};
