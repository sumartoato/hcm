module.exports = (sequelize, DataTypes) => {
  const EmployeeTaxInfo = sequelize.define('EmployeeTaxInfo', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    npwp: DataTypes.STRING(30),
    ptkpStatus: DataTypes.STRING(10),
    taxMethod: { type: DataTypes.ENUM('gross', 'gross_up', 'net'), defaultValue: 'gross' },
  }, { tableName: 'employee_tax_info' });

  const BpjsEnrollment = sequelize.define('BpjsEnrollment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    bpjsKesehatanNo: DataTypes.STRING(30),
    bpjsKetenagakerjaanNo: DataTypes.STRING(30),
    jknClass: DataTypes.STRING(10),
    enrolledDate: DataTypes.DATEONLY,
  }, { tableName: 'bpjs_enrollments' });

  return { EmployeeTaxInfo, BpjsEnrollment };
};
