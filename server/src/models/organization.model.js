module.exports = (sequelize, DataTypes) => {
  const Company = sequelize.define('Company', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    code: { type: DataTypes.STRING(20), unique: true },
    address: DataTypes.TEXT,
    phone: DataTypes.STRING(30),
    email: DataTypes.STRING(100),
    npwp: DataTypes.STRING(30),
    logo: DataTypes.STRING(255),
  }, { tableName: 'companies' });

  const Department = sequelize.define('Department', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    companyId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING(150), allowNull: false },
    code: { type: DataTypes.STRING(20) },
    parentId: { type: DataTypes.INTEGER, allowNull: true },
  }, { tableName: 'departments' });

  const Position = sequelize.define('Position', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    departmentId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING(150), allowNull: false },
    code: { type: DataTypes.STRING(20) },
    level: { type: DataTypes.INTEGER, defaultValue: 0 },
  }, { tableName: 'positions' });

  const JobGrade = sequelize.define('JobGrade', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(50), allowNull: false },
    code: { type: DataTypes.STRING(20) },
    level: { type: DataTypes.INTEGER, defaultValue: 0 },
    minSalary: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
    maxSalary: { type: DataTypes.DECIMAL(15, 2), defaultValue: 0 },
  }, { tableName: 'job_grades' });

  return { Company, Department, Position, JobGrade };
};
