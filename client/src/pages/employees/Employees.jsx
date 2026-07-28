import { useCallback, useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';

export default function Employees() {
  const [rows, setRows] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/employees', { params: { q: query || undefined, pageSize: 100 } });
      setRows(data.data || []);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    apiClient.get('/organization/departments', { params: { pageSize: 100 } }).then(({ data }) => setDepartments(data.data || []));
    apiClient.get('/organization/positions', { params: { pageSize: 100 } }).then(({ data }) => setPositions(data.data || []));
    apiClient.get('/organization/grades', { params: { pageSize: 100 } }).then(({ data }) => setGrades(data.data || []));
  }, []);

  const fields = [
    { name: 'employeeNumber', label: 'Employee Number', required: true },
    { name: 'firstName', label: 'First Name', required: true },
    { name: 'lastName', label: 'Last Name' },
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'gender', label: 'Gender', type: 'select', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
    { name: 'birthDate', label: 'Birth Date', type: 'date' },
    { name: 'joinDate', label: 'Join Date', type: 'date' },
    {
      name: 'employmentStatus', label: 'Employment Status', type: 'select',
      options: ['permanent', 'contract', 'probation', 'intern'].map((v) => ({ value: v, label: v })),
    },
    { name: 'departmentId', label: 'Department', type: 'select', options: departments.map((d) => ({ value: d.id, label: d.name })) },
    { name: 'positionId', label: 'Position', type: 'select', options: positions.map((p) => ({ value: p.id, label: p.name })) },
    { name: 'gradeId', label: 'Grade', type: 'select', options: grades.map((g) => ({ value: g.id, label: g.name })) },
    { name: 'bankName', label: 'Bank Name' },
    { name: 'bankAccount', label: 'Bank Account' },
    { name: 'nationalId', label: 'National ID (KTP)' },
    { name: 'npwp', label: 'NPWP' },
    {
      name: 'status', label: 'Status', type: 'select',
      options: ['active', 'inactive', 'resigned'].map((v) => ({ value: v, label: v })),
    },
  ];

  const columns = [
    { key: 'employeeNumber', label: 'ID' },
    { key: 'name', label: 'Name', render: (r) => `${r.firstName} ${r.lastName || ''}` },
    { key: 'Department.name', label: 'Department' },
    { key: 'Position.name', label: 'Position' },
    { key: 'employmentStatus', label: 'Employment' },
    { key: 'status', label: 'Status' },
  ];

  async function handleSave(values) {
    if (editing) {
      await apiClient.put(`/employees/${editing.id}`, values);
    } else {
      await apiClient.post('/employees', values);
    }
    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(row) {
    if (!window.confirm(`Delete employee ${row.firstName}?`)) return;
    await apiClient.delete(`/employees/${row.id}`);
    load();
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Employee Management</h2>
        <p className="page-description">Manage employee master data across the organization.</p>
      </div>

      <div className="toolbar">
        <input className="search-input" placeholder="Search employees..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>+ Add Employee</button>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        onEdit={(row) => { setEditing(row); setShowForm(true); }}
        onDelete={handleDelete}
      />

      {showForm && (
        <FormModal
          title={editing ? 'Edit Employee' : 'Add Employee'}
          fields={fields}
          initialValues={editing}
          onSubmit={handleSave}
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
}
