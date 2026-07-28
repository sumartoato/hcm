import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';

export default function Mss() {
  const [team, setTeam] = useState([]);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [overtimeRequests, setOvertimeRequests] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      apiClient.get('/mss/team'),
      apiClient.get('/mss/team/leave-requests'),
      apiClient.get('/mss/team/overtime-requests'),
    ]).then(([t, lr, ot]) => {
      setTeam(t.data);
      setLeaveRequests(lr.data);
      setOvertimeRequests(ot.data);
    }).catch((err) => setError(err.response?.data?.message || 'Failed to load MSS data'));
  }, []);

  async function handleApprove(id) {
    await apiClient.post(`/leave/requests/${id}/approve`);
    const { data } = await apiClient.get('/mss/team/leave-requests');
    setLeaveRequests(data);
  }

  async function handleReject(id) {
    await apiClient.post(`/leave/requests/${id}/reject`);
    const { data } = await apiClient.get('/mss/team/leave-requests');
    setLeaveRequests(data);
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Manager Self Service</h2>
        <p className="page-description">View your team and manage their requests.</p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <h3>My Team</h3>
      <DataTable
        columns={[
          { key: 'employeeNumber', label: 'ID' },
          { key: 'name', label: 'Name', render: (r) => `${r.firstName} ${r.lastName || ''}` },
          { key: 'Position.name', label: 'Position' },
        ]}
        rows={team}
      />

      <h3>Team Leave Requests</h3>
      <DataTable
        columns={[
          { key: 'Employee', label: 'Employee', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : '-') },
          { key: 'LeaveType.name', label: 'Type' },
          { key: 'startDate', label: 'Start' },
          { key: 'endDate', label: 'End' },
          { key: 'status', label: 'Status' },
          {
            key: 'actions', label: 'Actions', render: (r) => (
              r.status === 'pending' ? (
                <div className="inline-actions">
                  <button className="btn-link" onClick={() => handleApprove(r.id)}>Approve</button>
                  <button className="btn-link danger" onClick={() => handleReject(r.id)}>Reject</button>
                </div>
              ) : null
            ),
          },
        ]}
        rows={leaveRequests}
      />

      <h3>Team Overtime Requests</h3>
      <DataTable
        columns={[
          { key: 'Employee', label: 'Employee', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : '-') },
          { key: 'date', label: 'Date' },
          { key: 'totalHours', label: 'Hours' },
          { key: 'status', label: 'Status' },
        ]}
        rows={overtimeRequests}
      />
    </div>
  );
}
