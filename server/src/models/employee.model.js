module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeNumber: { type: DataTypes.STRING(30), allowNull: false, unique: true },
    userId: { type: DataTypes.INTEGER, allowNull: true },
    firstName: { type: DataTypes.STRING(100), allowNull: false },
    lastName: { type: DataTypes.STRING(100) },
    email: { type: DataTypes.STRING(100), unique: true },
    phone: DataTypes.STRING(30),
    gender: DataTypes.ENUM('male', 'female'),
    birthDate: DataTypes.DATEONLY,
    birthPlace: DataTypes.STRING(100),
    address: DataTypes.TEXT,
    maritalStatus: DataTypes.ENUM('single', 'married', 'divorced', 'widowed'),
    religion: DataTypes.STRING(30),
    bloodType: DataTypes.STRING(5),
    photo: DataTypes.STRING(255),
    joinDate: DataTypes.DATEONLY,
    employmentStatus: { type: DataTypes.ENUM('permanent', 'contract', 'probation', 'intern'), defaultValue: 'probation' },
    departmentId: { type: DataTypes.INTEGER, allowNull: true },
    positionId: { type: DataTypes.INTEGER, allowNull: true },
    gradeId: { type: DataTypes.INTEGER, allowNull: true },
    managerId: { type: DataTypes.INTEGER, allowNull: true },
    bankName: DataTypes.STRING(50),
    bankAccount: DataTypes.STRING(50),
    nationalId: DataTypes.STRING(30),
    npwp: DataTypes.STRING(30),
    status: { type: DataTypes.ENUM('active', 'inactive', 'resigned'), defaultValue: 'active' },
    terminationDate: DataTypes.DATEONLY,
  }, { tableName: 'employees' });

  const EmployeeFamily = sequelize.define('EmployeeFamily', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING(100), allowNull: false },
    relationship: DataTypes.STRING(30),
    birthDate: DataTypes.DATEONLY,
    occupation: DataTypes.STRING(100),
  }, { tableName: 'employee_family' });

  const EmployeeEducation = sequelize.define('EmployeeEducation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    level: DataTypes.STRING(30),
    institution: DataTypes.STRING(150),
    major: DataTypes.STRING(100),
    graduationYear: DataTypes.INTEGER,
    gpa: DataTypes.DECIMAL(3, 2),
  }, { tableName: 'employee_education' });

  const EmployeeDocument = sequelize.define('EmployeeDocument', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    docType: DataTypes.STRING(50),
    fileName: DataTypes.STRING(255),
    filePath: DataTypes.STRING(255),
  }, { tableName: 'employee_documents' });

  const EmployeeExperience = sequelize.define('EmployeeExperience', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    companyName: DataTypes.STRING(150),
    position: DataTypes.STRING(100),
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
    description: DataTypes.TEXT,
  }, { tableName: 'employee_experience' });

  return { Employee, EmployeeFamily, EmployeeEducation, EmployeeDocument, EmployeeExperience };
};
