module.exports = (sequelize, DataTypes) => {
  const InsurancePlan = sequelize.define('InsurancePlan', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    provider: DataTypes.STRING(150),
    coverageDetails: DataTypes.TEXT,
  }, { tableName: 'insurance_plans' });

  const EmployeeInsurance = sequelize.define('EmployeeInsurance', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    planId: { type: DataTypes.INTEGER, allowNull: false },
    policyNumber: DataTypes.STRING(50),
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
  }, { tableName: 'employee_insurance' });

  const MedicalClaim = sequelize.define('MedicalClaim', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    planId: DataTypes.INTEGER,
    claimDate: DataTypes.DATEONLY,
    amount: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    description: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('pending', 'approved', 'rejected', 'paid'), defaultValue: 'pending' },
  }, { tableName: 'medical_claims' });

  return { InsurancePlan, EmployeeInsurance, MedicalClaim };
};
