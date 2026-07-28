import { useCallback, useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import { useAuth } from '../../context/AuthContext';

export default function Leave() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const canApprove = ['Admin', 'HR', 'Manager'].includes(user?.role);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/leave/requests', { params: { pageSize: 100 } });
      setRows(data.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    apiClient.get('/leave/types', { params: { pageSize: 100 } }).then(({ data }) => setLeaveTypes(data.data || []));
  }, []);

  const fields = [
    { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
    { name: 'leaveTypeId', label: 'Leave Type', type: 'select', required: true, options: leaveTypes.map((t) => ({ value: t.id, label: t.name })) },
    { name: 'startDate', label: 'Start Date', type: 'date', required: true },
    { name: 'endDate', label: 'End Date', type: 'date', required: true },
    { name: 'reason', label: 'Reason', type: 'textarea' },
  ];

  const columns = [
    { key: 'Employee', label: 'Employee', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : r.employeeId) },
    { key: 'LeaveType.name', label: 'Type' },
    { key: 'startDate', label: 'Start' },
    { key: 'endDate', label: 'End' },
    { key: 'totalDays', label: 'Days' },
    { key: 'status', label: 'Status' },
    {
      key: 'actions', label: 'Approval', render: (r) => (
        canApprove && r.status === 'pending' ? (
          <div className="inline-actions">
            <button className="btn-link" onClick={() => handleApprove(r.id)}>Approve</button>
            <button className="btn-link danger" onClick={() => handleReject(r.id)}>Reject</button>
          </div>
        ) : null
      ),
    },
  ];

  async function handleApply(values) {
    await apiClient.post('/leave/requests', values);
    setShowForm(false);
    load();
  }

  async function handleApprove(id) {
    await apiClient.post(`/leave/requests/${id}/approve`);
    load();
  }

  async function handleReject(id) {
    await apiClient.post(`/leave/requests/${id}/reject`);
    load();
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Leave Management</h2>
        <p className="page-description">Apply for leave and manage approvals.</p>
      </div>

      <div className="toolbar">
        <button className="btn-primary" onClick={() => setShowForm(true)}>+ Apply for Leave</button>
      </div>

      <DataTable columns={columns} rows={rows} loading={loading} />

      {showForm && (
        <FormModal
          title="Apply for Leave"
          fields={fields}
          initialValues={null}
          onSubmit={handleApply}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
