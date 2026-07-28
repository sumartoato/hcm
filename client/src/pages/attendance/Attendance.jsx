import { useCallback, useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';
import { useAuth } from '../../context/AuthContext';

export default function Attendance() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = { pageSize: 100 };
      if (user?.employee?.id) params.employeeId = user.employee.id;
      const { data } = await apiClient.get('/attendance', { params });
      setRows(data.data || []);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  async function handleClockIn() {
    setMessage('');
    try {
      await apiClient.post('/attendance/clock-in', {});
      setMessage('Clocked in successfully.');
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to clock in');
    }
  }

  async function handleClockOut() {
    setMessage('');
    try {
      await apiClient.post('/attendance/clock-out', {});
      setMessage('Clocked out successfully.');
      load();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to clock out');
    }
  }

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'Employee.employeeNumber', label: 'Employee' },
    { key: 'name', label: 'Name', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : '-') },
    { key: 'clockIn', label: 'Clock In' },
    { key: 'clockOut', label: 'Clock Out' },
    { key: 'workHours', label: 'Hours' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Attendance</h2>
        <p className="page-description">Track daily clock-in/clock-out and attendance records.</p>
      </div>

      <div className="toolbar">
        <button className="btn-primary" onClick={handleClockIn}>Clock In</button>
        <button className="btn-secondary" onClick={handleClockOut}>Clock Out</button>
      </div>

      {message && <div className="alert-info">{message}</div>}

      <DataTable columns={columns} rows={rows} loading={loading} />
    </div>
  );
}
