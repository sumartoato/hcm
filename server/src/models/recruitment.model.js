module.exports = (sequelize, DataTypes) => {
  const JobVacancy = sequelize.define('JobVacancy', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(150), allowNull: false },
    departmentId: DataTypes.INTEGER,
    positionId: DataTypes.INTEGER,
    description: DataTypes.TEXT,
    requirements: DataTypes.TEXT,
    status: { type: DataTypes.ENUM('open', 'closed'), defaultValue: 'open' },
    openDate: DataTypes.DATEONLY,
    closeDate: DataTypes.DATEONLY,
    slots: { type: DataTypes.INTEGER, defaultValue: 1 },
  }, { tableName: 'job_vacancies' });

  const Candidate = sequelize.define('Candidate', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    vacancyId: { type: DataTypes.INTEGER, allowNull: false },
    fullName: { type: DataTypes.STRING(150), allowNull: false },
    email: DataTypes.STRING(100),
    phone: DataTypes.STRING(30),
    resumePath: DataTypes.STRING(255),
    source: DataTypes.STRING(50),
    status: { type: DataTypes.ENUM('applied', 'screening', 'interview', 'offer', 'hired', 'rejected'), defaultValue: 'applied' },
    appliedDate: DataTypes.DATEONLY,
  }, { tableName: 'candidates' });

  const InterviewSchedule = sequelize.define('InterviewSchedule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    candidateId: { type: DataTypes.INTEGER, allowNull: false },
    interviewerEmployeeId: DataTypes.INTEGER,
    scheduleDate: DataTypes.DATE,
    location: DataTypes.STRING(150),
    notes: DataTypes.TEXT,
    result: DataTypes.STRING(50),
  }, { tableName: 'interview_schedules' });

  return { JobVacancy, Candidate, InterviewSchedule };
};
