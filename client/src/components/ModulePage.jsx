import { useEffect, useState, useCallback } from 'react';
import apiClient from '../api/client';
import DataTable from './DataTable';
import FormModal from './FormModal';

export function ResourceTab({ resource }) {
  const { endpoint, columns, fields, label, searchable } = resource;
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.get(endpoint, { params: { q: query || undefined, pageSize: 100 } });
      setRows(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error(`Failed to load ${endpoint}`, err);
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [endpoint, query]);

  useEffect(() => { load(); }, [load]);

  async function handleSave(values) {
    if (editing) {
      await apiClient.put(`${endpoint}/${editing.id}`, values);
    } else {
      await apiClient.post(endpoint, values);
    }
    setShowForm(false);
    setEditing(null);
    load();
  }

  async function handleDelete(row) {
    if (!window.confirm('Delete this record?')) return;
    await apiClient.delete(`${endpoint}/${row.id}`);
    load();
  }

  return (
    <div className="module-tab">
      <div className="toolbar">
        {searchable && (
          <input
            className="search-input"
            placeholder={`Search ${label.toLowerCase()}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
        <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          + Add {label}
        </button>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={loading}
        onEdit={(row) => { setEditing(row); setShowForm(true); }}
        onDelete={handleDelete}
      />

      {showForm && (
        <FormModal
          title={editing ? `Edit ${label}` : `Add ${label}`}
          fields={fields}
          initialValues={editing}
          onSubmit={handleSave}
          onClose={() => { setShowForm(false); setEditing(null); }}
        />
      )}
    </div>
  );
}

export default function ModulePage({ title, description, resources }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = resources[activeIdx];

  return (
    <div className="page">
      <div className="page-header">
        <h2>{title}</h2>
        {description && <p className="page-description">{description}</p>}
      </div>

      {resources.length > 1 && (
        <div className="tabs">
          {resources.map((r, idx) => (
            <button
              key={r.key}
              className={`tab-btn ${idx === activeIdx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {r.label}
            </button>
          ))}
        </div>
      )}

      <ResourceTab key={active.key} resource={active} />
    </div>
  );
}
