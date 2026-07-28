import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import apiClient from '../../api/client';
import { useAuth } from '../../context/AuthContext';

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/dashboard/summary')
      .then(({ data }) => setSummary(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Welcome, {user?.username}</h2>
        <p className="page-description">Here is an overview of your organization.</p>
      </div>

      {loading && <div className="empty-state">Loading dashboard...</div>}

      {summary && (
        <>
          <div className="stat-grid">
            <StatCard label="Total Employees" value={summary.totalEmployees} />
            <StatCard label="Active Employees" value={summary.activeEmployees} />
            <StatCard label="Departments" value={summary.totalDepartments} />
            <StatCard label="Pending Leave Requests" value={summary.pendingLeaves} />
            <StatCard label="Open Vacancies" value={summary.openVacancies} />
            <StatCard label="Present Today" value={summary.todayPresent} />
          </div>

          <div className="card">
            <h3>Headcount by Department</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={summary.byDepartment}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}
