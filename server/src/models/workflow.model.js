module.exports = (sequelize, DataTypes) => {
  const ApprovalWorkflow = sequelize.define('ApprovalWorkflow', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    module: { type: DataTypes.STRING(50), allowNull: false },
    name: { type: DataTypes.STRING(150), allowNull: false },
    steps: { type: DataTypes.JSON },
  }, { tableName: 'approval_workflows' });

  const ApprovalRequest = sequelize.define('ApprovalRequest', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    module: { type: DataTypes.STRING(50), allowNull: false },
    referenceId: { type: DataTypes.INTEGER, allowNull: false },
    requestedBy: { type: DataTypes.INTEGER, allowNull: false },
    currentStep: { type: DataTypes.INTEGER, defaultValue: 1 },
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
  }, { tableName: 'approval_requests' });

  const ApprovalStep = sequelize.define('ApprovalStep', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    requestId: { type: DataTypes.INTEGER, allowNull: false },
    approverId: { type: DataTypes.INTEGER, allowNull: false },
    stepOrder: { type: DataTypes.INTEGER, defaultValue: 1 },
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected'), defaultValue: 'pending' },
    actionDate: DataTypes.DATE,
    comments: DataTypes.TEXT,
  }, { tableName: 'approval_steps' });

  return { ApprovalWorkflow, ApprovalRequest, ApprovalStep };
};
