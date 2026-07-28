module.exports = (sequelize, DataTypes) => {
  const OnboardingProgram = sequelize.define('OnboardingProgram', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    description: DataTypes.TEXT,
  }, { tableName: 'onboarding_programs' });

  const OnboardingTask = sequelize.define('OnboardingTask', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    programId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(150), allowNull: false },
    description: DataTypes.TEXT,
    dueDays: { type: DataTypes.INTEGER, defaultValue: 1 },
  }, { tableName: 'onboarding_tasks' });

  const EmployeeOnboarding = sequelize.define('EmployeeOnboarding', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    programId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('in_progress', 'completed'), defaultValue: 'in_progress' },
    startDate: DataTypes.DATEONLY,
  }, { tableName: 'employee_onboarding' });

  const EmployeeOnboardingTask = sequelize.define('EmployeeOnboardingTask', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeOnboardingId: { type: DataTypes.INTEGER, allowNull: false },
    taskId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('pending', 'completed'), defaultValue: 'pending' },
    completedDate: DataTypes.DATEONLY,
  }, { tableName: 'employee_onboarding_tasks' });

  return { OnboardingProgram, OnboardingTask, EmployeeOnboarding, EmployeeOnboardingTask };
};
