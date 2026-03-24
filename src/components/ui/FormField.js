import React from 'react';
import './FormField.css';

export default function FormField({ label, error, children }) {
  return (
    <div className="form-field">
      {label && <label className="form-field__label">{label}</label>}
      {children}
      {error && <p className="form-field__error">{error}</p>}
    </div>
  );
}

export function Input(props) {
  return <input className="form-input" {...props} />;
}

export function Select({ options, ...props }) {
  return (
    <select className="form-select" {...props}>
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

export function SubmitButton({ children, loading, ...props }) {
  return (
    <button className="form-submit" disabled={loading} {...props}>
      {loading && <span className="form-submit__spinner" />}
      {children}
    </button>
  );
}