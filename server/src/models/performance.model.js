module.exports = (sequelize, DataTypes) => {
  const PerformanceReviewCycle = sequelize.define('PerformanceReviewCycle', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    startDate: DataTypes.DATEONLY,
    endDate: DataTypes.DATEONLY,
    status: { type: DataTypes.ENUM('open', 'closed'), defaultValue: 'open' },
  }, { tableName: 'performance_review_cycles' });

  const PerformanceReview = sequelize.define('PerformanceReview', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    cycleId: { type: DataTypes.INTEGER, allowNull: false },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    reviewerId: DataTypes.INTEGER,
    score: DataTypes.DECIMAL(5, 2),
    comments: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('draft', 'submitted', 'finalized'), defaultValue: 'draft' },
  }, { tableName: 'performance_reviews' });

  const PerformanceGoal = sequelize.define('PerformanceGoal', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: { type: DataTypes.INTEGER, allowNull: false },
    cycleId: DataTypes.INTEGER,
    goal: { type: DataTypes.STRING(255), allowNull: false },
    target: DataTypes.STRING(150),
    achievement: DataTypes.STRING(150),
    weight: { type: DataTypes.DECIMAL(5, 2), defaultValue: 0 },
  }, { tableName: 'performance_goals' });

  return { PerformanceReviewCycle, PerformanceReview, PerformanceGoal };
};
