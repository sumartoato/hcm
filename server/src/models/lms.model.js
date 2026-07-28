module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(150), allowNull: false },
    description: DataTypes.TEXT,
    category: DataTypes.STRING(100),
    durationHours: { type: DataTypes.DECIMAL(5, 1), defaultValue: 0 },
  }, { tableName: 'courses' });

  const CourseEnrollment = sequelize.define('CourseEnrollment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('enrolled', 'in_progress', 'completed'), defaultValue: 'enrolled' },
    enrolledDate: DataTypes.DATEONLY,
    completedDate: DataTypes.DATEONLY,
    score: DataTypes.DECIMAL(5, 2),
  }, { tableName: 'course_enrollments' });

  return { Course, CourseEnrollment };
};
