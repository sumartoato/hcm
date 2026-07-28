import { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import apiClient from '../api/client';

const COLORS = ['#4f46e5', '#059669', '#d97706', '#dc2626', '#2563eb', '#7c3aed'];

function ChartCard({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={280}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export default function Reports() {
  const [byDepartment, setByDepartment] = useState([]);
  const [byStatus, setByStatus] = useState([]);
  const [byGender, setByGender] = useState([]);
  const [byLeaveType, setByLeaveType] = useState([]);

  useEffect(() => {
    apiClient.get('/reports/headcount-by-department').then(({ data }) => setByDepartment(data));
    apiClient.get('/reports/headcount-by-status').then(({ data }) => setByStatus(data));
    apiClient.get('/reports/gender-distribution').then(({ data }) => setByGender(data));
    apiClient.get('/reports/leave-by-type').then(({ data }) => setByLeaveType(data));
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Reporting & Analytics</h2>
        <p className="page-description">Key workforce metrics across the organization.</p>
      </div>

      <div className="report-grid">
        <ChartCard title="Headcount by Department">
          <BarChart data={byDepartment}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="department" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill={COLORS[0]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Headcount by Employment Status">
          <PieChart>
            <Pie data={byStatus} dataKey="count" nameKey="status" outerRadius={90} label>
              {byStatus.map((entry, idx) => <Cell key={entry.status} fill={COLORS[idx % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Gender Distribution">
          <PieChart>
            <Pie data={byGender} dataKey="count" nameKey="gender" outerRadius={90} label>
              {byGender.map((entry, idx) => <Cell key={entry.gender} fill={COLORS[idx % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartCard>

        <ChartCard title="Approved Leave by Type">
          <BarChart data={byLeaveType}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="leaveType" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill={COLORS[2]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartCard>
      </div>
    </div>
  );
}
