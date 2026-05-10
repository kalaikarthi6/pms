'use client';

import { InputHTMLAttributes } from 'react';

interface FormFieldProps {
  label?: string;
  error?: string;
  hint?: string;
  children?: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  error,
  hint,
  children,
  className = '',
}: FormFieldProps) {
  return (
    <div className={`form-field ${className}`}>
      {label && <label className="form-label">{label}</label>}
      {children}
      {error && <span className="form-error">{error}</span>}
      {hint && <span className="form-hint">{hint}</span>}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({
  label,
  error,
  hint,
  className = '',
  ...props
}: InputProps) {
  return (
    <FormField label={label} error={error} hint={hint} className={className}>
      <input className={`form-input ${className}`} {...props} />
    </FormField>
  );
}
