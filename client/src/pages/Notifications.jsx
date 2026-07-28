import { useCallback, useEffect, useState } from 'react';
import apiClient from '../api/client';
import DataTable from '../components/DataTable';

export default function Notifications() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get('/notifications');
      setRows(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function markRead(id) {
    await apiClient.post(`/notifications/${id}/read`);
    load();
  }

  async function markAllRead() {
    await apiClient.post('/notifications/read-all');
    load();
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'message', label: 'Message' },
    { key: 'isRead', label: 'Read', render: (r) => (r.isRead ? 'Yes' : 'No') },
    { key: 'createdAt', label: 'Date', render: (r) => new Date(r.createdAt).toLocaleString() },
    {
      key: 'actions', label: '', render: (r) => (
        !r.isRead ? <button className="btn-link" onClick={() => markRead(r.id)}>Mark as read</button> : null
      ),
    },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h2>Notification Center</h2>
        <p className="page-description">All notifications addressed to your account.</p>
      </div>
      <div className="toolbar">
        <button className="btn-secondary" onClick={markAllRead}>Mark all as read</button>
      </div>
      <DataTable columns={columns} rows={rows} loading={loading} />
    </div>
  );
}
