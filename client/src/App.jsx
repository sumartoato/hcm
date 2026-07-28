import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import ModulePage from './components/ModulePage';

import Login from './pages/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Employees from './pages/employees/Employees';
import Organization from './pages/organization/Organization';
import Attendance from './pages/attendance/Attendance';
import Leave from './pages/leave/Leave';
import Payroll from './pages/payroll/Payroll';
import Ess from './pages/ess/Ess';
import Mss from './pages/mss/Mss';
import AiAssistant from './pages/ai/AiAssistant';
import Notifications from './pages/Notifications';
import Reports from './pages/Reports';
import Administration from './pages/Administration';

import {
  recruitmentConfig, onboardingConfig, shiftConfig, taxConfig, performanceConfig,
  competencyConfig, careerConfig, lmsConfig, assetConfig, reimbursementConfig,
  medicalConfig, hseConfig, employeeRelationsConfig, letterConfig, contractConfig,
  exitConfig, workflowConfig,
} from './config/moduleConfig';

function Overtime() {
  return (
    <ModulePage
      title="Overtime"
      description="Employee overtime requests."
      resources={[{
        key: 'overtime', label: 'Overtime Requests', endpoint: '/overtime',
        columns: [
          { key: 'Employee', label: 'Employee', render: (r) => (r.Employee ? `${r.Employee.firstName} ${r.Employee.lastName || ''}` : r.employeeId) },
          { key: 'date', label: 'Date' },
          { key: 'totalHours', label: 'Hours' },
          { key: 'status', label: 'Status' },
        ],
        fields: [
          { name: 'employeeId', label: 'Employee ID', type: 'number', required: true },
          { name: 'date', label: 'Date', type: 'date', required: true },
          { name: 'startTime', label: 'Start Time', type: 'time' },
          { name: 'endTime', label: 'End Time', type: 'time' },
          { name: 'totalHours', label: 'Total Hours', type: 'number' },
          { name: 'reason', label: 'Reason', type: 'textarea' },
          { name: 'status', label: 'Status', type: 'select', options: [{ value: 'pending', label: 'pending' }, { value: 'approved', label: 'approved' }, { value: 'rejected', label: 'rejected' }] },
        ],
      }]}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={(
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            )}
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="organization" element={<Organization />} />
            <Route path="recruitment" element={<ModulePage {...recruitmentConfig} />} />
            <Route path="onboarding" element={<ModulePage {...onboardingConfig} />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="shifts" element={<ModulePage {...shiftConfig} />} />
            <Route path="leave" element={<Leave />} />
            <Route path="overtime" element={<Overtime />} />
            <Route path="payroll" element={<Payroll />} />
            <Route path="tax" element={<ModulePage {...taxConfig} />} />
            <Route path="performance" element={<ModulePage {...performanceConfig} />} />
            <Route path="competency" element={<ModulePage {...competencyConfig} />} />
            <Route path="career" element={<ModulePage {...careerConfig} />} />
            <Route path="lms" element={<ModulePage {...lmsConfig} />} />
            <Route path="assets" element={<ModulePage {...assetConfig} />} />
            <Route path="reimbursement" element={<ModulePage {...reimbursementConfig} />} />
            <Route path="medical" element={<ModulePage {...medicalConfig} />} />
            <Route path="hse" element={<ModulePage {...hseConfig} />} />
            <Route path="employee-relations" element={<ModulePage {...employeeRelationsConfig} />} />
            <Route path="letters" element={<ModulePage {...letterConfig} />} />
            <Route path="contracts" element={<ModulePage {...contractConfig} />} />
            <Route path="exit" element={<ModulePage {...exitConfig} />} />
            <Route path="ess" element={<Ess />} />
            <Route path="mss" element={<Mss />} />
            <Route path="workflow" element={<ModulePage {...workflowConfig} />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="reports" element={<Reports />} />
            <Route path="ai-assistant" element={<AiAssistant />} />
            <Route path="administration" element={<Administration />} />
            <Route path="*" element={<div className="page">Page not found</div>} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
