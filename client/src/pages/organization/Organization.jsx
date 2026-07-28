import ModulePage from '../../components/ModulePage';

const config = {
  title: 'Organization Management',
  description: 'Manage companies, departments, positions, and job grades.',
  resources: [
    {
      key: 'companies', label: 'Companies', endpoint: '/organization/companies', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'code', label: 'Code' }, { key: 'phone', label: 'Phone' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'code', label: 'Code' },
        { name: 'address', label: 'Address', type: 'textarea' },
        { name: 'phone', label: 'Phone' },
        { name: 'email', label: 'Email' },
        { name: 'npwp', label: 'NPWP' },
      ],
    },
    {
      key: 'departments', label: 'Departments', endpoint: '/organization/departments', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'code', label: 'Code' }, { key: 'Company.name', label: 'Company' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'code', label: 'Code' },
        { name: 'companyId', label: 'Company ID', type: 'number', required: true },
        { name: 'parentId', label: 'Parent Department ID', type: 'number' },
      ],
    },
    {
      key: 'positions', label: 'Positions', endpoint: '/organization/positions', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'code', label: 'Code' }, { key: 'Department.name', label: 'Department' }, { key: 'level', label: 'Level' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'code', label: 'Code' },
        { name: 'departmentId', label: 'Department ID', type: 'number', required: true },
        { name: 'level', label: 'Level', type: 'number' },
      ],
    },
    {
      key: 'grades', label: 'Job Grades', endpoint: '/organization/grades', searchable: true,
      columns: [{ key: 'name', label: 'Name' }, { key: 'code', label: 'Code' }, { key: 'minSalary', label: 'Min Salary' }, { key: 'maxSalary', label: 'Max Salary' }],
      fields: [
        { name: 'name', label: 'Name', required: true },
        { name: 'code', label: 'Code' },
        { name: 'level', label: 'Level', type: 'number' },
        { name: 'minSalary', label: 'Min Salary', type: 'number' },
        { name: 'maxSalary', label: 'Max Salary', type: 'number' },
      ],
    },
  ],
};

export default function Organization() {
  return <ModulePage {...config} />;
}
