const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const db = require('../models');

const {
  Role, User, Company, Department, Position, JobGrade, Employee,
  LeaveType, LeaveBalance, EmployeeSalary, Shift,
} = db;

async function seed() {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });

  const [adminRole] = await Role.findOrCreate({ where: { name: 'Admin' }, defaults: { description: 'System administrator' } });
  const [hrRole] = await Role.findOrCreate({ where: { name: 'HR' }, defaults: { description: 'Human Resources staff' } });
  const [managerRole] = await Role.findOrCreate({ where: { name: 'Manager' }, defaults: { description: 'Department / team manager' } });
  const [employeeRole] = await Role.findOrCreate({ where: { name: 'Employee' }, defaults: { description: 'Regular employee' } });

  const [company] = await Company.findOrCreate({
    where: { code: 'HRD01' },
    defaults: { name: 'PT Human Capital Sejahtera', address: 'Jakarta, Indonesia', phone: '021-1234567', email: 'info@hrd-demo.local' },
  });

  const [deptHR] = await Department.findOrCreate({ where: { code: 'HR', companyId: company.id }, defaults: { name: 'Human Resources', companyId: company.id } });
  const [deptIT] = await Department.findOrCreate({ where: { code: 'IT', companyId: company.id }, defaults: { name: 'Information Technology', companyId: company.id } });
  const [deptFIN] = await Department.findOrCreate({ where: { code: 'FIN', companyId: company.id }, defaults: { name: 'Finance', companyId: company.id } });

  const [posHRManager] = await Position.findOrCreate({ where: { code: 'HR-MGR', departmentId: deptHR.id }, defaults: { name: 'HR Manager', departmentId: deptHR.id, level: 3 } });
  const [posHRStaff] = await Position.findOrCreate({ where: { code: 'HR-STF', departmentId: deptHR.id }, defaults: { name: 'HR Staff', departmentId: deptHR.id, level: 1 } });
  const [posITManager] = await Position.findOrCreate({ where: { code: 'IT-MGR', departmentId: deptIT.id }, defaults: { name: 'IT Manager', departmentId: deptIT.id, level: 3 } });
  const [posITStaff] = await Position.findOrCreate({ where: { code: 'IT-STF', departmentId: deptIT.id }, defaults: { name: 'Software Engineer', departmentId: deptIT.id, level: 1 } });

  const [gradeA] = await JobGrade.findOrCreate({ where: { code: 'G1' }, defaults: { name: 'Staff', level: 1, minSalary: 5000000, maxSalary: 8000000 } });
  const [gradeB] = await JobGrade.findOrCreate({ where: { code: 'G3' }, defaults: { name: 'Manager', level: 3, minSalary: 15000000, maxSalary: 25000000 } });

  const [empManager] = await Employee.findOrCreate({
    where: { employeeNumber: 'EMP0001' },
    defaults: {
      firstName: 'Budi', lastName: 'Santoso', email: 'budi.manager@hrd-demo.local', gender: 'male',
      joinDate: '2022-01-10', employmentStatus: 'permanent', departmentId: deptIT.id, positionId: posITManager.id,
      gradeId: gradeB.id, status: 'active',
    },
  });

  const [empHrStaff] = await Employee.findOrCreate({
    where: { employeeNumber: 'EMP0002' },
    defaults: {
      firstName: 'Siti', lastName: 'Rahayu', email: 'siti.hr@hrd-demo.local', gender: 'female',
      joinDate: '2022-03-15', employmentStatus: 'permanent', departmentId: deptHR.id, positionId: posHRStaff.id,
      gradeId: gradeA.id, status: 'active',
    },
  });

  const [empStaff] = await Employee.findOrCreate({
    where: { employeeNumber: 'EMP0003' },
    defaults: {
      firstName: 'Andi', lastName: 'Wijaya', email: 'andi.staff@hrd-demo.local', gender: 'male',
      joinDate: '2023-06-01', employmentStatus: 'permanent', departmentId: deptIT.id, positionId: posITStaff.id,
      gradeId: gradeA.id, managerId: empManager.id, status: 'active',
    },
  });

  async function ensureUser(username, email, password, role, employee) {
    const existing = await User.findOne({ where: { username } });
    if (existing) return existing;
    const passwordHash = await bcrypt.hash(password, 10);
    return User.create({ username, email, passwordHash, roleId: role.id, employeeId: employee ? employee.id : null });
  }

  await ensureUser('admin', 'admin@hrd-demo.local', 'Admin@123', adminRole, null);
  await ensureUser('siti.hr', 'siti.hr@hrd-demo.local', 'Hr@12345', hrRole, empHrStaff);
  await ensureUser('budi.manager', 'budi.manager@hrd-demo.local', 'Manager@123', managerRole, empManager);
  await ensureUser('andi.staff', 'andi.staff@hrd-demo.local', 'Employee@123', employeeRole, empStaff);

  await EmployeeSalary.findOrCreate({ where: { employeeId: empManager.id }, defaults: { basicSalary: 20000000, effectiveDate: '2022-01-10' } });
  await EmployeeSalary.findOrCreate({ where: { employeeId: empHrStaff.id }, defaults: { basicSalary: 7000000, effectiveDate: '2022-03-15' } });
  await EmployeeSalary.findOrCreate({ where: { employeeId: empStaff.id }, defaults: { basicSalary: 8000000, effectiveDate: '2023-06-01' } });

  const [annualLeave] = await LeaveType.findOrCreate({ where: { code: 'ANNUAL' }, defaults: { name: 'Annual Leave', maxDaysPerYear: 12, isPaid: true } });
  await LeaveType.findOrCreate({ where: { code: 'SICK' }, defaults: { name: 'Sick Leave', maxDaysPerYear: 12, isPaid: true } });
  await LeaveType.findOrCreate({ where: { code: 'UNPAID' }, defaults: { name: 'Unpaid Leave', maxDaysPerYear: 0, isPaid: false } });

  const currentYear = new Date().getFullYear();
  for (const emp of [empManager, empHrStaff, empStaff]) {
    await LeaveBalance.findOrCreate({
      where: { employeeId: emp.id, leaveTypeId: annualLeave.id, year: currentYear },
      defaults: { allocatedDays: 12, usedDays: 0 },
    });
  }

  await Shift.findOrCreate({ where: { name: 'Regular Shift' }, defaults: { startTime: '08:00:00', endTime: '17:00:00', breakDuration: 60 } });

  console.log('Seed completed successfully.');
  console.log('---');
  console.log('Login credentials:');
  console.log('  Admin:   admin / Admin@123');
  console.log('  HR:      siti.hr / Hr@12345');
  console.log('  Manager: budi.manager / Manager@123');
  console.log('  Employee:andi.staff / Employee@123');

  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
