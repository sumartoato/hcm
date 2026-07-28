import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Header({ onToggleSidebar }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="topbar">
      <button className="btn-icon menu-toggle" onClick={onToggleSidebar}>
        <Menu size={20} />
      </button>
      <div className="topbar-spacer" />
      <button className="btn-icon" onClick={() => navigate('/notifications')} title="Notifications">
        <Bell size={18} />
      </button>
      <div className="user-chip">
        <span className="user-name">{user?.username}</span>
        <span className="user-role">{user?.role}</span>
      </div>
      <button className="btn-icon" onClick={handleLogout} title="Logout">
        <LogOut size={18} />
      </button>
    </header>
  );
}
