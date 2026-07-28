import { useCallback, useEffect, useState } from 'react';
import apiClient from '../../api/client';
import DataTable from '../../components/DataTable';

export default function Payroll() {
  const [runs, setRuns] = useState([]);
  const [payslips, setPayslips] = useState([]);
  const [selectedRun, setSelectedRun] = useState(null);
  const [loading, setLoading] = useState(true);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [message, setMessage] = useState('');

  const loadRuns = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/payroll/runs');
      setRuns(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadRuns(); }, [loadRuns]);

  useEffect(() => {
    if (!selectedRun) { setPayslips([]); return; }
    apiClient.get('/payroll/payslips', { params: { payrollRunId: selectedRun } }).then(({ data }) => setPayslips(data));
  }, [selectedRun]);

  async function handleGenerate() {
    setMessage('');
    try {
      await apiClient.post('/payroll/runs/generate', { periodMonth: Number(month), periodYear: Number(year) });
      setMessage('Payroll run generated successfully.');
      loadRuns();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to generate payroll run');
    }
  }

  const runColumns = [
    { key: 'periodMonth', label: 'Month' },
    { key: 'periodYear', label: 'Year' },
    { key: 'status', label: 'Status' },
    {
      key: 'view', label: '', render: (r) => (
        <button className="btn-link" onClick={() => setSelectedRun(r.id)}>View Payslips</button>
      ),
    },
  ];

  const payslipColumns = [
    { key: 'name', label: 'Employee', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : r.employeeId) },
    { key: 'basicSalary', label: 'Basic Salary' },
    { key: 'totalEarnings', label: 'Earnings' },
    { key: 'totalDeductions', label: 'Deductions' },
    { key: 'netSalary', label: 'Net Salary' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Payroll</h2>
        <p className="page-description">Generate monthly payroll runs and view payslips.</p>
      </div>

      <div className="card">
        <h3>Generate Payroll Run</h3>
        <div className="toolbar">
          <input type="number" min="1" max="12" value={month} onChange={(e) => setMonth(e.target.value)} style={{ width: 90 }} placeholder="Month" />
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} style={{ width: 110 }} placeholder="Year" />
          <button className="btn-primary" onClick={handleGenerate}>Generate Payroll Run</button>
        </div>
        {message && <div className="alert-info">{message}</div>}
      </div>

      <h3>Payroll Runs</h3>
      <DataTable columns={runColumns} rows={runs} loading={loading} />

      {selectedRun && (
        <>
          <h3>Payslips</h3>
          <DataTable columns={payslipColumns} rows={payslips} loading={false} />
        </>
      )}
    </div>
  );
}
