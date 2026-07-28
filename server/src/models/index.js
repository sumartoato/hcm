const { DataTypes, Sequelize } = require('sequelize');
const sequelize = require('../config/database');

const db = { sequelize, Sequelize };

Object.assign(db, require('./auth.model')(sequelize, DataTypes));
Object.assign(db, require('./organization.model')(sequelize, DataTypes));
Object.assign(db, require('./employee.model')(sequelize, DataTypes));
Object.assign(db, require('./recruitment.model')(sequelize, DataTypes));
Object.assign(db, require('./onboarding.model')(sequelize, DataTypes));
Object.assign(db, require('./attendance.model')(sequelize, DataTypes));
Object.assign(db, require('./shift.model')(sequelize, DataTypes));
Object.assign(db, require('./leave.model')(sequelize, DataTypes));
Object.assign(db, require('./overtime.model')(sequelize, DataTypes));
Object.assign(db, require('./payroll.model')(sequelize, DataTypes));
Object.assign(db, require('./tax.model')(sequelize, DataTypes));
Object.assign(db, require('./performance.model')(sequelize, DataTypes));
Object.assign(db, require('./competency.model')(sequelize, DataTypes));
Object.assign(db, require('./career.model')(sequelize, DataTypes));
Object.assign(db, require('./lms.model')(sequelize, DataTypes));
Object.assign(db, require('./asset.model')(sequelize, DataTypes));
Object.assign(db, require('./reimbursement.model')(sequelize, DataTypes));
Object.assign(db, require('./medical.model')(sequelize, DataTypes));
Object.assign(db, require('./hse.model')(sequelize, DataTypes));
Object.assign(db, require('./employeeRelations.model')(sequelize, DataTypes));
Object.assign(db, require('./letter.model')(sequelize, DataTypes));
Object.assign(db, require('./contract.model')(sequelize, DataTypes));
Object.assign(db, require('./exit.model')(sequelize, DataTypes));
Object.assign(db, require('./workflow.model')(sequelize, DataTypes));
Object.assign(db, require('./notification.model')(sequelize, DataTypes));
Object.assign(db, require('./admin.model')(sequelize, DataTypes));
Object.assign(db, require('./ai.model')(sequelize, DataTypes));

const {
  Role, User,
  Company, Department, Position, JobGrade,
  Employee, EmployeeFamily, EmployeeEducation, EmployeeDocument, EmployeeExperience,
  JobVacancy, Candidate, InterviewSchedule,
  OnboardingProgram, OnboardingTask, EmployeeOnboarding, EmployeeOnboardingTask,
  AttendanceRecord,
  Shift, ShiftSchedule,
  LeaveType, LeaveBalance, LeaveRequest,
  OvertimeRequest,
  PayrollComponent, EmployeeSalary, PayrollRun, Payslip,
  EmployeeTaxInfo, BpjsEnrollment,
  PerformanceReviewCycle, PerformanceReview, PerformanceGoal,
  Competency, EmployeeCompetency,
  CareerPath, SuccessionPlan,
  Course, CourseEnrollment,
  Asset, AssetAssignment,
  ReimbursementCategory, ReimbursementRequest,
  InsurancePlan, EmployeeInsurance, MedicalClaim,
  Incident, SafetyTraining, SafetyInspection,
  ERCase,
  LetterTemplate, GeneratedLetter,
  Contract,
  Resignation, ExitInterview, ClearanceChecklist,
  ApprovalWorkflow, ApprovalRequest, ApprovalStep,
  Notification,
  AuditLog,
  AiConversation, AiMessage,
} = db;

// Auth
User.belongsTo(Role, { foreignKey: 'roleId' });
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Employee, { foreignKey: 'employeeId' });

// Organization
Department.belongsTo(Company, { foreignKey: 'companyId' });
Company.hasMany(Department, { foreignKey: 'companyId' });
Department.belongsTo(Department, { as: 'parent', foreignKey: 'parentId' });
Position.belongsTo(Department, { foreignKey: 'departmentId' });
Department.hasMany(Position, { foreignKey: 'departmentId' });

// Employee
Employee.belongsTo(Department, { foreignKey: 'departmentId' });
Employee.belongsTo(Position, { foreignKey: 'positionId' });
Employee.belongsTo(JobGrade, { foreignKey: 'gradeId' });
Employee.belongsTo(Employee, { as: 'manager', foreignKey: 'managerId' });
Employee.hasMany(Employee, { as: 'subordinates', foreignKey: 'managerId' });
Employee.hasMany(EmployeeFamily, { foreignKey: 'employeeId' });
Employee.hasMany(EmployeeEducation, { foreignKey: 'employeeId' });
Employee.hasMany(EmployeeDocument, { foreignKey: 'employeeId' });
Employee.hasMany(EmployeeExperience, { foreignKey: 'employeeId' });
EmployeeFamily.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeEducation.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeDocument.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeExperience.belongsTo(Employee, { foreignKey: 'employeeId' });

// Recruitment
JobVacancy.belongsTo(Department, { foreignKey: 'departmentId' });
JobVacancy.belongsTo(Position, { foreignKey: 'positionId' });
Candidate.belongsTo(JobVacancy, { foreignKey: 'vacancyId' });
JobVacancy.hasMany(Candidate, { foreignKey: 'vacancyId' });
InterviewSchedule.belongsTo(Candidate, { foreignKey: 'candidateId' });
Candidate.hasMany(InterviewSchedule, { foreignKey: 'candidateId' });

// Onboarding
OnboardingTask.belongsTo(OnboardingProgram, { foreignKey: 'programId' });
OnboardingProgram.hasMany(OnboardingTask, { foreignKey: 'programId' });
EmployeeOnboarding.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeOnboarding.belongsTo(OnboardingProgram, { foreignKey: 'programId' });
EmployeeOnboardingTask.belongsTo(EmployeeOnboarding, { foreignKey: 'employeeOnboardingId' });
EmployeeOnboardingTask.belongsTo(OnboardingTask, { foreignKey: 'taskId' });

// Attendance / Shift
AttendanceRecord.belongsTo(Employee, { foreignKey: 'employeeId' });
Employee.hasMany(AttendanceRecord, { foreignKey: 'employeeId' });
ShiftSchedule.belongsTo(Employee, { foreignKey: 'employeeId' });
ShiftSchedule.belongsTo(Shift, { foreignKey: 'shiftId' });

// Leave / Overtime
LeaveBalance.belongsTo(Employee, { foreignKey: 'employeeId' });
LeaveBalance.belongsTo(LeaveType, { foreignKey: 'leaveTypeId' });
LeaveRequest.belongsTo(Employee, { foreignKey: 'employeeId' });
LeaveRequest.belongsTo(LeaveType, { foreignKey: 'leaveTypeId' });
Employee.hasMany(LeaveRequest, { foreignKey: 'employeeId' });
OvertimeRequest.belongsTo(Employee, { foreignKey: 'employeeId' });
Employee.hasMany(OvertimeRequest, { foreignKey: 'employeeId' });

// Payroll / Tax
EmployeeSalary.belongsTo(Employee, { foreignKey: 'employeeId' });
Payslip.belongsTo(PayrollRun, { foreignKey: 'payrollRunId' });
Payslip.belongsTo(Employee, { foreignKey: 'employeeId' });
PayrollRun.hasMany(Payslip, { foreignKey: 'payrollRunId' });
EmployeeTaxInfo.belongsTo(Employee, { foreignKey: 'employeeId' });
BpjsEnrollment.belongsTo(Employee, { foreignKey: 'employeeId' });

// Performance / Competency / Career
PerformanceReview.belongsTo(PerformanceReviewCycle, { foreignKey: 'cycleId' });
PerformanceReview.belongsTo(Employee, { foreignKey: 'employeeId' });
PerformanceGoal.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeCompetency.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeCompetency.belongsTo(Competency, { foreignKey: 'competencyId' });
CareerPath.belongsTo(Position, { as: 'fromPosition', foreignKey: 'positionId' });
CareerPath.belongsTo(Position, { as: 'toPosition', foreignKey: 'nextPositionId' });
SuccessionPlan.belongsTo(Position, { foreignKey: 'positionId' });
SuccessionPlan.belongsTo(Employee, { foreignKey: 'candidateEmployeeId' });

// LMS
CourseEnrollment.belongsTo(Course, { foreignKey: 'courseId' });
CourseEnrollment.belongsTo(Employee, { foreignKey: 'employeeId' });
Course.hasMany(CourseEnrollment, { foreignKey: 'courseId' });

// Asset
AssetAssignment.belongsTo(Asset, { foreignKey: 'assetId' });
AssetAssignment.belongsTo(Employee, { foreignKey: 'employeeId' });
Asset.hasMany(AssetAssignment, { foreignKey: 'assetId' });

// Reimbursement / Medical
ReimbursementRequest.belongsTo(Employee, { foreignKey: 'employeeId' });
ReimbursementRequest.belongsTo(ReimbursementCategory, { foreignKey: 'categoryId' });
EmployeeInsurance.belongsTo(Employee, { foreignKey: 'employeeId' });
EmployeeInsurance.belongsTo(InsurancePlan, { foreignKey: 'planId' });
MedicalClaim.belongsTo(Employee, { foreignKey: 'employeeId' });

// HSE / ER
Incident.belongsTo(Employee, { as: 'reporter', foreignKey: 'reportedBy' });
ERCase.belongsTo(Employee, { foreignKey: 'employeeId' });

// Letter / Contract / Exit
GeneratedLetter.belongsTo(LetterTemplate, { foreignKey: 'templateId' });
GeneratedLetter.belongsTo(Employee, { foreignKey: 'employeeId' });
Contract.belongsTo(Employee, { foreignKey: 'employeeId' });
Employee.hasMany(Contract, { foreignKey: 'employeeId' });
Resignation.belongsTo(Employee, { foreignKey: 'employeeId' });
ExitInterview.belongsTo(Resignation, { foreignKey: 'resignationId' });
ClearanceChecklist.belongsTo(Resignation, { foreignKey: 'resignationId' });
Resignation.hasMany(ClearanceChecklist, { foreignKey: 'resignationId' });

// Workflow / Notification
ApprovalStep.belongsTo(ApprovalRequest, { foreignKey: 'requestId' });
ApprovalRequest.hasMany(ApprovalStep, { foreignKey: 'requestId' });
Notification.belongsTo(User, { foreignKey: 'userId' });

// AI
AiMessage.belongsTo(AiConversation, { foreignKey: 'conversationId' });
AiConversation.hasMany(AiMessage, { foreignKey: 'conversationId' });
AiConversation.belongsTo(User, { foreignKey: 'userId' });

module.exports = db;
