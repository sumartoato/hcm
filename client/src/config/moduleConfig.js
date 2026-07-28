// Generic resource configs for peripheral modules rendered via <ModulePage>.
// columns: table display; fields: create/edit form fields.

const statusOptions = (values) => values.map((v) => ({ value: v, label: v }));

export const recruitmentConfig = {
  title: 'Recruitment (ATS)',
  description: 'Manage job vacancies, candidates, and interview schedules.',
  resources: [
    {
      key: 'vacancies', label: 'Vacancies', endpoint: '/recruitment/vacancies', searchable: true,
      columns: [
        { key: 'title', label: 'Title' },
        { key: 'status', label: 'Status' },
        { key: 'slots', label: 'Slots' },
        { key: 'openDate', label: 'Open Date' },
      ],
      fields: [
        { name: 'title', label: 'Title', required: true },
        { name: 'departmentId', label: 'Department ID', type: 'number' },
        { name: 'positionId', label: 'Position ID', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'requirements', label: 'Requirements', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['open', 'closed']) },
        { name: 'openDate', label: 'Open Date', type: 'date' },
        { name: 'closeDate', label: 'Close Date', type: 'date' },
        { name: 'slots', label: 'Slots', type: 'number' },
      ],
    },
    {
      key: 'candidates', label: 'Candidates', endpoint: '/recruitment/candidates', searchable: true,
      columns: [
        { key: 'fullName', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'status', label: 'Status' },
        { key: 'appliedDate', label: 'Applied' },
      ],
      fields: [
        { name: 'vacancyId', label: 'Vacancy ID', type: 'number', required: true },
        { name: 'fullName', label: 'Full Name', required: true },
        { name: 'email', label: 'Email' },
        { name: 'phone', label: 'Phone' },
        { name: 'source', label: 'Source' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['applied', 'screening', 'interview', 'offer', 'hired', 'rejected']) },
        { name: 'appliedDate', label: 'Applied Date', type: 'date' },
      ],
    },
    {
      key: 'interviews', label: 'Interviews', endpoint: '/recruitment/interviews',
      columns: [
        { key: 'candidateId', label: 'Candidate ID' },
        { key: 'scheduleDate', label: 'Schedule' },
        { key: 'location', label: 'Location' },
        { key: 'result', label: 'Result' },
      ],
      fields: [
        { name: 'candidateId', label: 'Candidate ID', type: 'number', required: true },
        { name: 'interviewerEmployeeId', label: 'Interviewer Employee ID', type: 'number' },
        { name: 'scheduleDate', label: 'Schedule Date', type: 'datetime-local' },
        { name: 'location', label: 'Location' },
        { name: 'notes', label: 'Notes', type: 'textarea' },
        { name: 'result', label: 'Result' },
      ],
    },
  ],
};

export const onboardingConfig = {
  title: 'Onboarding',
  description: 'Onboarding programs and task checklists for new employees.',
  resources: [
    {
      key: 'programs', label: 'Programs', endpoint: '/onboarding/programs', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'description', label: 'Description' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ],
    },
    {
      key: 'tasks', label: 'Tasks', endpoint: '/onboarding/tasks',
      columns: [{ key: 'title', label: 'Title' }, { key: 'dueDays', label: 'Due (days)' }],
      fields: [
        { name: 'programId', label: 'Program ID', type: 'number', required: true },
        { name: 'title', label: 'Title', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'dueDays', label: 'Due Days', type: 'number' },
      ],
    },
    {
      key: 'employee-onboarding', label: 'Employee Onboarding', endpoint: '/onboarding/employee-onboarding',
      columns: [
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'programId', label: 'Program ID' },
        { key: 'status', label: 'Status' },
        { key: 'startDate', label: 'Start Date' },
      ],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'programId', label: 'Program ID', type: 'number', required: true },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['in_progress', 'completed']) },
        { name: 'startDate', label: 'Start Date', type: 'date' },
      ],
    },
  ],
};

export const shiftConfig = {
  title: 'Shift Management',
  description: 'Define work shifts and assign schedules to employees.',
  resources: [
    {
      key: 'shifts', label: 'Shifts', endpoint: '/shifts/shifts', searchable: true,
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'startTime', label: 'Start' },
        { key: 'endTime', label: 'End' },
        { key: 'isNightShift', label: 'Night Shift', render: (r) => (r.isNightShift ? 'Yes' : 'No') },
      ],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'startTime', label: 'Start Time', type: 'time', required: true },
        { name: 'endTime', label: 'End Time', type: 'time', required: true },
        { name: 'breakDuration', label: 'Break Duration (minutes)', type: 'number' },
        { name: 'isNightShift', label: 'Night Shift', type: 'checkbox' },
      ],
    },
    {
      key: 'schedules', label: 'Schedules', endpoint: '/shifts/schedules',
      columns: [
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'shiftId', label: 'Shift ID' },
        { key: 'date', label: 'Date' },
      ],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'shiftId', label: 'Shift ID', type: 'number', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
      ],
    },
  ],
};

export const taxConfig = {
  title: 'Tax & BPJS',
  description: 'Employee tax information and BPJS enrollment records.',
  resources: [
    {
      key: 'info', label: 'Tax Info', endpoint: '/tax/info',
      columns: [
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'npwp', label: 'NPWP' },
        { key: 'ptkpStatus', label: 'PTKP' },
        { key: 'taxMethod', label: 'Method' },
      ],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'npwp', label: 'NPWP' },
        { name: 'ptkpStatus', label: 'PTKP Status' },
        { name: 'taxMethod', label: 'Tax Method', type: 'select', options: statusOptions(['gross', 'gross_up', 'net']) },
      ],
    },
    {
      key: 'bpjs', label: 'BPJS Enrollments', endpoint: '/tax/bpjs',
      columns: [
        { key: 'employeeId', label: 'Employee ID' },
        { key: 'bpjsKesehatanNo', label: 'BPJS Kesehatan' },
        { key: 'bpjsKetenagakerjaanNo', label: 'BPJS Ketenagakerjaan' },
      ],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'bpjsKesehatanNo', label: 'BPJS Kesehatan No.' },
        { name: 'bpjsKetenagakerjaanNo', label: 'BPJS Ketenagakerjaan No.' },
        { name: 'jknClass', label: 'JKN Class' },
        { name: 'enrolledDate', label: 'Enrolled Date', type: 'date' },
      ],
    },
  ],
};

export const performanceConfig = {
  title: 'Performance Management',
  description: 'Review cycles, employee reviews, and performance goals.',
  resources: [
    {
      key: 'cycles', label: 'Review Cycles', endpoint: '/performance/cycles', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'startDate', label: 'Start' }, { key: 'endDate', label: 'End' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['open', 'closed']) },
      ],
    },
    {
      key: 'reviews', label: 'Reviews', endpoint: '/performance/reviews',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'cycleId', label: 'Cycle ID' }, { key: 'score', label: 'Score' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'cycleId', label: 'Cycle ID', type: 'number', required: true },
        { name: 'reviewerId', label: 'Reviewer Employee ID', type: 'number' },
        { name: 'score', label: 'Score', type: 'number' },
        { name: 'comments', label: 'Comments', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['draft', 'submitted', 'finalized']) },
      ],
    },
    {
      key: 'goals', label: 'Goals', endpoint: '/performance/goals',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'goal', label: 'Goal' }, { key: 'weight', label: 'Weight' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'cycleId', label: 'Cycle ID', type: 'number' },
        { name: 'goal', label: 'Goal', required: true },
        { name: 'target', label: 'Target' },
        { name: 'achievement', label: 'Achievement' },
        { name: 'weight', label: 'Weight (%)', type: 'number' },
      ],
    },
  ],
};

export const competencyConfig = {
  title: 'Competency',
  description: 'Competency library and employee competency assessments.',
  resources: [
    {
      key: 'competencies', label: 'Competencies', endpoint: '/competency/competencies', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'category', label: 'Category' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'category', label: 'Category' },
        { name: 'description', label: 'Description', type: 'textarea' },
      ],
    },
    {
      key: 'employee-competencies', label: 'Employee Competencies', endpoint: '/competency/employee-competencies',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'competencyId', label: 'Competency ID' }, { key: 'level', label: 'Level' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'competencyId', label: 'Competency ID', type: 'number', required: true },
        { name: 'level', label: 'Level (1-5)', type: 'number' },
        { name: 'assessedDate', label: 'Assessed Date', type: 'date' },
        { name: 'assessorId', label: 'Assessor Employee ID', type: 'number' },
      ],
    },
  ],
};

export const careerConfig = {
  title: 'Career & Succession',
  description: 'Career paths between positions and succession planning.',
  resources: [
    {
      key: 'paths', label: 'Career Paths', endpoint: '/career/paths',
      columns: [{ key: 'positionId', label: 'From Position ID' }, { key: 'nextPositionId', label: 'To Position ID' }],
      fields: [
        { name: 'positionId', label: 'From Position ID', type: 'number', required: true },
        { name: 'nextPositionId', label: 'To Position ID', type: 'number', required: true },
        { name: 'requirements', label: 'Requirements', type: 'textarea' },
      ],
    },
    {
      key: 'succession-plans', label: 'Succession Plans', endpoint: '/career/succession-plans',
      columns: [{ key: 'positionId', label: 'Position ID' }, { key: 'candidateEmployeeId', label: 'Candidate Employee ID' }, { key: 'readiness', label: 'Readiness' }],
      fields: [
        { name: 'positionId', label: 'Position ID', type: 'number', required: true },
        { name: 'candidateEmployeeId', label: 'Candidate Employee ID', type: 'number', required: true },
        { name: 'readiness', label: 'Readiness', type: 'select', options: statusOptions(['ready_now', '1_year', '2_3_years']) },
        { name: 'notes', label: 'Notes', type: 'textarea' },
      ],
    },
  ],
};

export const lmsConfig = {
  title: 'Learning Management (LMS)',
  description: 'Courses and employee enrollments.',
  resources: [
    {
      key: 'courses', label: 'Courses', endpoint: '/lms/courses', searchable: true,
      columns: [{ key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'durationHours', label: 'Hours' }],
      fields: [
        { name: 'title', label: 'Title', required: true },
        { name: 'category', label: 'Category' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'durationHours', label: 'Duration (hours)', type: 'number' },
      ],
    },
    {
      key: 'enrollments', label: 'Enrollments', endpoint: '/lms/enrollments',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'courseId', label: 'Course ID' }, { key: 'status', label: 'Status' }, { key: 'score', label: 'Score' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'courseId', label: 'Course ID', type: 'number', required: true },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['enrolled', 'in_progress', 'completed']) },
        { name: 'enrolledDate', label: 'Enrolled Date', type: 'date' },
        { name: 'completedDate', label: 'Completed Date', type: 'date' },
        { name: 'score', label: 'Score', type: 'number' },
      ],
    },
  ],
};

export const assetConfig = {
  title: 'Asset Management',
  description: 'Company assets and employee assignments.',
  resources: [
    {
      key: 'assets', label: 'Assets', endpoint: '/assets/assets', searchable: true,
      columns: [{ key: 'assetCode', label: 'Code' }, { key: 'name', label: 'Name' }, { key: 'condition', label: 'Condition' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'assetCode', label: 'Asset Code', required: true },
        { name: 'name', label: 'Name', required: true },
        { name: 'category', label: 'Category' },
        { name: 'purchaseDate', label: 'Purchase Date', type: 'date' },
        { name: 'purchaseCost', label: 'Purchase Cost', type: 'number' },
        { name: 'condition', label: 'Condition', type: 'select', options: statusOptions(['new', 'good', 'fair', 'damaged']) },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['available', 'assigned', 'maintenance', 'disposed']) },
      ],
    },
    {
      key: 'assignments', label: 'Assignments', endpoint: '/assets/assignments',
      columns: [{ key: 'assetId', label: 'Asset ID' }, { key: 'employeeId', label: 'Employee ID' }, { key: 'assignedDate', label: 'Assigned' }, { key: 'returnedDate', label: 'Returned' }],
      fields: [
        { name: 'assetId', label: 'Asset ID', type: 'number', required: true },
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'assignedDate', label: 'Assigned Date', type: 'date' },
        { name: 'returnedDate', label: 'Returned Date', type: 'date' },
        { name: 'notes', label: 'Notes' },
      ],
    },
  ],
};

export const reimbursementConfig = {
  title: 'Reimbursement',
  description: 'Reimbursement categories and employee claims.',
  resources: [
    {
      key: 'categories', label: 'Categories', endpoint: '/reimbursement/categories', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'maxAmount', label: 'Max Amount' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'maxAmount', label: 'Max Amount', type: 'number' },
      ],
    },
    {
      key: 'requests', label: 'Requests', endpoint: '/reimbursement/requests',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'categoryId', label: 'Category ID' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'categoryId', label: 'Category ID', type: 'number', required: true },
        { name: 'amount', label: 'Amount', type: 'number', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['pending', 'approved', 'rejected', 'paid']) },
        { name: 'submittedDate', label: 'Submitted Date', type: 'date' },
      ],
    },
  ],
};

export const medicalConfig = {
  title: 'Medical & Insurance',
  description: 'Insurance plans, enrollments, and medical claims.',
  resources: [
    {
      key: 'plans', label: 'Insurance Plans', endpoint: '/medical/plans', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'provider', label: 'Provider' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'provider', label: 'Provider' },
        { name: 'coverageDetails', label: 'Coverage Details', type: 'textarea' },
      ],
    },
    {
      key: 'enrollments', label: 'Enrollments', endpoint: '/medical/enrollments',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'planId', label: 'Plan ID' }, { key: 'policyNumber', label: 'Policy No.' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'planId', label: 'Plan ID', type: 'number', required: true },
        { name: 'policyNumber', label: 'Policy Number' },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
      ],
    },
    {
      key: 'claims', label: 'Medical Claims', endpoint: '/medical/claims',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'claimDate', label: 'Claim Date' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'planId', label: 'Plan ID', type: 'number' },
        { name: 'claimDate', label: 'Claim Date', type: 'date' },
        { name: 'amount', label: 'Amount', type: 'number' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['pending', 'approved', 'rejected', 'paid']) },
      ],
    },
  ],
};

export const hseConfig = {
  title: 'HSE',
  description: 'Health, Safety & Environment: incidents, trainings, inspections.',
  resources: [
    {
      key: 'incidents', label: 'Incidents', endpoint: '/hse/incidents',
      columns: [{ key: 'incidentDate', label: 'Date' }, { key: 'location', label: 'Location' }, { key: 'severity', label: 'Severity' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'reportedBy', label: 'Reported By (Employee ID)', type: 'number', required: true },
        { name: 'incidentDate', label: 'Incident Date', type: 'datetime-local' },
        { name: 'location', label: 'Location' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'severity', label: 'Severity', type: 'select', options: statusOptions(['low', 'medium', 'high', 'critical']) },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['open', 'investigating', 'closed']) },
      ],
    },
    {
      key: 'trainings', label: 'Safety Trainings', endpoint: '/hse/trainings', searchable: true,
      columns: [{ key: 'title', label: 'Title' }, { key: 'date', label: 'Date' }, { key: 'location', label: 'Location' }],
      fields: [
        { name: 'title', label: 'Title', required: true },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'location', label: 'Location' },
      ],
    },
    {
      key: 'inspections', label: 'Safety Inspections', endpoint: '/hse/inspections',
      columns: [{ key: 'location', label: 'Location' }, { key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'location', label: 'Location', required: true },
        { name: 'inspectorId', label: 'Inspector Employee ID', type: 'number' },
        { name: 'date', label: 'Date', type: 'date' },
        { name: 'findings', label: 'Findings', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['open', 'resolved']) },
      ],
    },
  ],
};

export const employeeRelationsConfig = {
  title: 'Employee Relations',
  description: 'Grievance, disciplinary, and counseling cases.',
  resources: [
    {
      key: 'cases', label: 'Cases', endpoint: '/employee-relations',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'caseType', label: 'Type' }, { key: 'status', label: 'Status' }, { key: 'openedDate', label: 'Opened' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'caseType', label: 'Case Type', type: 'select', options: statusOptions(['grievance', 'disciplinary', 'counseling', 'other']) },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['open', 'in_progress', 'closed']) },
        { name: 'openedDate', label: 'Opened Date', type: 'date' },
        { name: 'closedDate', label: 'Closed Date', type: 'date' },
        { name: 'handledBy', label: 'Handled By (Employee ID)', type: 'number' },
      ],
    },
  ],
};

export const letterConfig = {
  title: 'Letter Management',
  description: 'Letter templates and generated letters per employee.',
  resources: [
    {
      key: 'templates', label: 'Templates', endpoint: '/letters/templates', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'category', label: 'Category' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'category', label: 'Category' },
        { name: 'contentTemplate', label: 'Content Template', type: 'textarea' },
      ],
    },
    {
      key: 'generated', label: 'Generated Letters', endpoint: '/letters/generated',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'letterNumber', label: 'Number' }, { key: 'issuedDate', label: 'Issued' }],
      fields: [
        { name: 'templateId', label: 'Template ID', type: 'number', required: true },
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'letterNumber', label: 'Letter Number' },
        { name: 'issuedDate', label: 'Issued Date', type: 'date' },
      ],
    },
  ],
};

export const contractConfig = {
  title: 'Contract Management',
  description: 'Employment contracts (PKWT/PKWTT) and their status.',
  resources: [
    {
      key: 'contracts', label: 'Contracts', endpoint: '/contracts',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'contractType', label: 'Type' }, { key: 'startDate', label: 'Start' }, { key: 'endDate', label: 'End' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'contractType', label: 'Contract Type', type: 'select', options: statusOptions(['PKWT', 'PKWTT', 'internship', 'other']) },
        { name: 'startDate', label: 'Start Date', type: 'date' },
        { name: 'endDate', label: 'End Date', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['active', 'expired', 'terminated']) },
        { name: 'notes', label: 'Notes', type: 'textarea' },
      ],
    },
  ],
};

export const exitConfig = {
  title: 'Exit Management',
  description: 'Resignations, exit interviews, and clearance checklists.',
  resources: [
    {
      key: 'resignations', label: 'Resignations', endpoint: '/exit/resignations',
      columns: [{ key: 'employeeId', label: 'Employee ID' }, { key: 'resignationDate', label: 'Resignation Date' }, { key: 'lastWorkingDate', label: 'Last Working Date' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
        { name: 'resignationDate', label: 'Resignation Date', type: 'date' },
        { name: 'lastWorkingDate', label: 'Last Working Date', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['pending', 'approved', 'rejected']) },
      ],
    },
    {
      key: 'exit-interviews', label: 'Exit Interviews', endpoint: '/exit/exit-interviews',
      columns: [{ key: 'resignationId', label: 'Resignation ID' }, { key: 'date', label: 'Date' }],
      fields: [
        { name: 'resignationId', label: 'Resignation ID', type: 'number', required: true },
        { name: 'conductedBy', label: 'Conducted By (Employee ID)', type: 'number' },
        { name: 'notes', label: 'Notes', type: 'textarea' },
        { name: 'date', label: 'Date', type: 'date' },
      ],
    },
    {
      key: 'clearance', label: 'Clearance Checklist', endpoint: '/exit/clearance',
      columns: [{ key: 'resignationId', label: 'Resignation ID' }, { key: 'item', label: 'Item' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'resignationId', label: 'Resignation ID', type: 'number', required: true },
        { name: 'item', label: 'Item', required: true },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['pending', 'cleared']) },
        { name: 'checkedBy', label: 'Checked By (Employee ID)', type: 'number' },
      ],
    },
  ],
};

export const workflowConfig = {
  title: 'Workflow & Approval',
  description: 'Approval workflows and pending approval requests.',
  resources: [
    {
      key: 'workflows', label: 'Workflows', endpoint: '/workflow/workflows',
      columns: [{ key: 'module', label: 'Module' }, { key: 'name', label: 'Name' }],
      fields: [
        { name: 'module', label: 'Module', required: true },
        { name: 'name', label: 'Name', required: true },
      ],
    },
    {
      key: 'requests', label: 'Requests', endpoint: '/workflow/requests',
      columns: [{ key: 'module', label: 'Module' }, { key: 'referenceId', label: 'Reference ID' }, { key: 'status', label: 'Status' }],
      fields: [
        { name: 'module', label: 'Module', required: true },
        { name: 'referenceId', label: 'Reference ID', type: 'number', required: true },
        { name: 'requestedBy', label: 'Requested By (User ID)', type: 'number', required: true },
        { name: 'status', label: 'Status', type: 'select', options: statusOptions(['pending', 'approved', 'rejected']) },
      ],
    },
  ],
};

export const administrationConfig = {
  title: 'Administration',
  description: 'Roles, system settings, and audit logs.',
  resources: [
    {
      key: 'roles', label: 'Roles', endpoint: '/admin/roles',
      columns: [{ key: 'name', label: 'Name' }, { key: 'description', label: 'Description' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'description', label: 'Description' },
      ],
    },
    {
      key: 'settings', label: 'System Settings', endpoint: '/admin/settings',
      columns: [{ key: 'key', label: 'Key' }, { key: 'value', label: 'Value' }],
      fields: [
        { name: 'key', label: 'Key', required: true },
        { name: 'value', label: 'Value', type: 'textarea' },
      ],
    },
    {
      key: 'audit-logs', label: 'Audit Logs', endpoint: '/admin/audit-logs',
      columns: [{ key: 'userId', label: 'User ID' }, { key: 'action', label: 'Action' }, { key: 'module', label: 'Module' }, { key: 'createdAt', label: 'Date' }],
      fields: [],
    },
  ],
};
