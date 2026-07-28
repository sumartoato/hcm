import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';

export default function Ess() {
  const [profile, setProfile] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [balances, setBalances] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [payslips, setPayslips] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      apiClient.get('/ess/profile'),
      apiClient.get('/ess/leave-requests'),
      apiClient.get('/ess/leave-balances'),
      apiClient.get('/ess/attendance'),
      apiClient.get('/ess/payslips'),
    ]).then(([p, lr, b, a, ps]) => {
      setProfile(p.data);
      setLeaveRequests(lr.data);
      setBalances(b.data);
      setAttendance(a.data);
      setPayslips(ps.data);
    }).catch((err) => setError(err.response?.data?.message || 'Failed to load ESS data'));
  }, []);

  if (error) {
    return (
      <div className="page">
        <div className="page-header"><h2>Employee Self Service</h2></div>
        <div className="alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Employee Self Service</h2>
        <p className="page-description">View your own profile, leave, attendance, and payslips.</p>
      </div>

      {profile && (
        <div className="card">
          <h3>My Profile</h3>
          <p><strong>{profile.firstName} {profile.lastName}</strong> — {profile.employeeNumber}</p>
          <p>{profile.email} · {profile.Department?.name} · {profile.Position?.name}</p>
        </div>
      )}

      <h3>Leave Balances</h3>
      <DataTable
        columns={[
          { key: 'LeaveType.name', label: 'Leave Type' },
          { key: 'year', label: 'Year' },
          { key: 'allocatedDays', label: 'Allocated' },
          { key: 'usedDays', label: 'Used' },
        ]}
        rows={balances}
      />

      <h3>My Leave Requests</h3>
      <DataTable
        columns={[
          { key: 'LeaveType.name', label: 'Type' },
          { key: 'startDate', label: 'Start' },
          { key: 'endDate', label: 'End' },
          { key: 'status', label: 'Status' },
        ]}
        rows={leaveRequests}
      />

      <h3>Recent Attendance</h3>
      <DataTable
        columns={[
          { key: 'date', label: 'Date' },
          { key: 'clockIn', label: 'Clock In' },
          { key: 'clockOut', label: 'Clock Out' },
          { key: 'status', label: 'Status' },
        ]}
        rows={attendance}
      />

      <h3>Payslips</h3>
      <DataTable
        columns={[
          { key: 'PayrollRun', label: 'Period', render: (r) => (r.PayrollRun ? `${r.PayrollRun.periodMonth}/${r.PayrollRun.periodYear}` : '-') },
          { key: 'netSalary', label: 'Net Salary' },
        ]}
        rows={payslips}
      />
    </div>
  );
}
