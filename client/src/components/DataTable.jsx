export default function DataTable({ columns, rows, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="empty-state">Loading...</div>;
  }

  if (!rows || rows.length === 0) {
    return <div className="empty-state">No data yet.</div>;
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            {(onEdit || onDelete) && <th className="actions-col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key}>{col.render ? col.render(row) : (col.key.split('.').reduce((o, k) => o?.[k], row) ?? '-')}</td>
              ))}
              {(onEdit || onDelete) && (
                <td className="actions-col">
                  {onEdit && <button className="btn-link" onClick={() => onEdit(row)}>Edit</button>}
                  {onDelete && <button className="btn-link danger" onClick={() => onDelete(row)}>Delete</button>}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
