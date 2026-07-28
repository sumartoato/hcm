import {
  LayoutDashboard, Users, Building2, UserPlus, ClipboardList, Clock, CalendarClock,
  CalendarDays, Timer, Wallet, Receipt, Target, Award, TrendingUp, GraduationCap,
  Package, ReceiptText, HeartPulse, ShieldAlert, MessageSquareWarning, FileText,
  FileSignature, LogOut as LogOutIcon, UserCircle, Users2, GitBranch, Bell, BarChart3,
  Bot, Settings,
} from 'lucide-react';

export const menuSections = [
  {
    title: 'Main',
    items: [
      { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'Core HR',
    items: [
      { path: '/employees', label: 'Employee Management', icon: Users },
      { path: '/organization', label: 'Organization Management', icon: Building2 },
      { path: '/recruitment', label: 'Recruitment (ATS)', icon: UserPlus },
      { path: '/onboarding', label: 'Onboarding', icon: ClipboardList },
    ],
  },
  {
    title: 'Time & Attendance',
    items: [
      { path: '/attendance', label: 'Attendance', icon: Clock },
      { path: '/shifts', label: 'Shift Management', icon: CalendarClock },
      { path: '/leave', label: 'Leave Management', icon: CalendarDays },
      { path: '/overtime', label: 'Overtime', icon: Timer },
    ],
  },
  {
    title: 'Compensation',
    items: [
      { path: '/payroll', label: 'Payroll', icon: Wallet },
      { path: '/tax', label: 'Tax & BPJS', icon: Receipt },
    ],
  },
  {
    title: 'Talent',
    items: [
      { path: '/performance', label: 'Performance Management', icon: Target },
      { path: '/competency', label: 'Competency', icon: Award },
      { path: '/career', label: 'Career & Succession', icon: TrendingUp },
      { path: '/lms', label: 'Learning Management (LMS)', icon: GraduationCap },
    ],
  },
  {
    title: 'Benefits & Facilities',
    items: [
      { path: '/assets', label: 'Asset Management', icon: Package },
      { path: '/reimbursement', label: 'Reimbursement', icon: ReceiptText },
      { path: '/medical', label: 'Medical & Insurance', icon: HeartPulse },
      { path: '/hse', label: 'HSE', icon: ShieldAlert },
    ],
  },
  {
    title: 'Relations & Documents',
    items: [
      { path: '/employee-relations', label: 'Employee Relations', icon: MessageSquareWarning },
      { path: '/letters', label: 'Letter Management', icon: FileText },
      { path: '/contracts', label: 'Contract Management', icon: FileSignature },
      { path: '/exit', label: 'Exit Management', icon: LogOutIcon },
    ],
  },
  {
    title: 'Self Service',
    items: [
      { path: '/ess', label: 'Employee Self Service', icon: UserCircle },
      { path: '/mss', label: 'Manager Self Service', icon: Users2 },
    ],
  },
  {
    title: 'System',
    items: [
      { path: '/workflow', label: 'Workflow & Approval', icon: GitBranch },
      { path: '/notifications', label: 'Notification Center', icon: Bell },
      { path: '/reports', label: 'Reporting & Analytics', icon: BarChart3 },
      { path: '/ai-assistant', label: 'AI Assistant', icon: Bot },
      { path: '/administration', label: 'Administration', icon: Settings },
    ],
  },
];
