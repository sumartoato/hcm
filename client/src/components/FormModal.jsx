import { useEffect, useState } from 'react';

export default function FormModal({ title, fields, initialValues, onSubmit, onClose }) {
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const defaults = {};
    fields.forEach((f) => {
      defaults[f.name] = initialValues?.[f.name] ?? (f.type === 'checkbox' ? false : '');
    });
    setValues(defaults);
  }, [initialValues, fields]);

  function handleChange(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const sanitized = {};
      fields.forEach((f) => {
        const raw = values[f.name];
        if ((f.type === 'number') && (raw === '' || raw === null || raw === undefined)) {
          sanitized[f.name] = null;
        } else if (f.type === 'number') {
          sanitized[f.name] = Number(raw);
        } else if (raw === '') {
          sanitized[f.name] = null;
        } else {
          sanitized[f.name] = raw;
        }
      });
      await onSubmit(sanitized);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="btn-icon" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="alert-error">{error}</div>}
            {fields.map((f) => (
              <div className="form-group" key={f.name}>
                <label>{f.label}{f.required && ' *'}</label>
                {f.type === 'select' ? (
                  <select
                    value={values[f.name] ?? ''}
                    required={f.required}
                    onChange={(e) => handleChange(f.name, e.target.value)}
                  >
                    <option value="">-- Select --</option>
                    {f.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : f.type === 'textarea' ? (
                  <textarea
                    value={values[f.name] ?? ''}
                    required={f.required}
                    onChange={(e) => handleChange(f.name, e.target.value)}
                    rows={3}
                  />
                ) : f.type === 'checkbox' ? (
                  <input
                    type="checkbox"
                    checked={!!values[f.name]}
                    onChange={(e) => handleChange(f.name, e.target.checked)}
                  />
                ) : (
                  <input
                    type={f.type || 'text'}
                    value={values[f.name] ?? ''}
                    required={f.required}
                    onChange={(e) => handleChange(f.name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
