import { useCallback, useEffect, useState } from 'react';
import apiClient from '../api/client';
import DataTable from '../components/DataTable';
import FormModal from '../components/FormModal';
import { ResourceTab } from '../components/ModulePage';
import { administrationConfig } from '../config/moduleConfig';

function UsersTab() {
  const [rows, setRows] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/admin/users');
      setRows(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    apiClient.get('/admin/roles', { params: { pageSize: 100 } }).then(({ data }) => setRoles(data.data || []));
  }, []);

  const fields = [
    { name: 'username', label: 'Username', required: !editing },
    { name: 'email', label: 'Email', required: !editing },
    { name: 'password', label: editing ? 'New Password (leave blank to keep)' : 'Password', type: 'password', required: !editing },
    { name: 'roleId', label: 'Role', type: 'select', required: true, options: roles.map((r) => ({ value: r.id, label: r.name })) },
    { name: 'employeeId', label: 'Linked Employee ID', type: 'number' },
  ];

  const columns = [
    { key: 'username', label: 'Username' },
    { key: 'email', label: 'Email' },
    { key: 'Role.name', label: 'Role' },
    { key: 'isActive', label: 'Active', render: (r) => (r.isActive ? 'Yes' : 'No') },
    { key: 'lastLogin', label: 'Last Login', render: (r) => (r.lastLogin ? new Date(r.lastLogin).toLocaleString() : '-') },
  ];

  async function handleSave(values) {
    const payload = { ...values };
    if (!payload.password) delete payload.password;
    if (editing) {
      await apiClient.put(`/admin/users/${editing.id}`, payload);
    } else {
      await apiClient.post('/admin/users', payload);
    }
    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(row) {
    if (!window.confirm(`Delete user ${row.username}?`)) return;
    await apiClient.delete(`/admin/users/${row.id}`);
    load();
  }

  return (
    <div className="module-tab">
      <div className="toolbar">
        <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>+ Add User</button>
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
          title={editing ? 'Edit User' : 'Add User'}
          fields={fields}
          initialValues={editing}
          onSubmit={handleSave}
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
}

export default function Administration() {
  const tabs = [{ key: 'users', label: 'Users' }, ...administrationConfig.resources];
  const [activeIdx, setActiveIdx] = useState(0);
  const active = tabs[activeIdx];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Administration</h2>
        <p className="page-description">Manage users, roles, system settings, and audit logs.</p>
      </div>

      <div className="tabs">
        {tabs.map((t, idx) => (
          <button key={t.key} className={`tab-btn ${idx === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(idx)}>
            {t.label}
          </button>
        ))}
      </div>

      {active.key === 'users' ? <UsersTab /> : <ResourceTab key={active.key} resource={active} />}
    </div>
  );
}
