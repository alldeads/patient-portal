import React from 'react';

interface InputFieldProps {
  label: string;
  id: string;
  type?: 'text' | 'email' | 'tel' | 'date' | 'password';
  placeholder?: string;
  value?: string;
  error?: string;
  required?: boolean;
  className?: string;
  register?: any; // React Hook Form register function
  disabled?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  id,
  type = 'text',
  placeholder,
  error,
  required = false,
  className = '',
  register,
  disabled = false
}) => {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && '*'}
      </label>
      <input
        {...(register ? register(id) : {})}
        type={type}
        id={id}
        disabled={disabled}
        placeholder={placeholder}
        className={`w-full px-3 py-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${
          error ? 'border-red-300' : 'border-gray-300'
        }`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default React.memo(InputField);