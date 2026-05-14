import React from 'react';

// Reusable Input Component
export const CustomInput = React.forwardRef(({ label, error, ...props }, ref) => {
  return (
    <div className="mb-3">
      {label && <label className="form-label text-bold">{label}</label>}
      <input
        ref={ref}
        className={`kb-input ${error ? 'border-danger' : ''}`}
        {...props}
      />
      {error && <small className="text-danger mt-1 d-block">{error.message}</small>}
    </div>
  );
});

// Reusable TextArea Component
export const CustomTextArea = React.forwardRef(({ label, error, ...props }, ref) => {
  return (
    <div className="mb-3">
      {label && <label className="form-label text-bold">{label}</label>}
      <textarea
        ref={ref}
        className={`kb-input ${error ? 'border-danger' : ''}`}
        rows="4"
        {...props}
      ></textarea>
      {error && <small className="text-danger mt-1 d-block">{error.message}</small>}
    </div>
  );
});