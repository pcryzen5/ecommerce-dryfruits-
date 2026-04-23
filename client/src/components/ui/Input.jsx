/**
 * Input Component - Styled input with label and error handling
 */
export default function Input({
  label,
  error,
  type = 'text',
  className = '',
  inputClassName = '',
  ...props
}) {
  const isTextarea = type === 'textarea';
  const Component = isTextarea ? 'textarea' : 'input';

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-forest-800">
          {label}
        </label>
      )}
      <Component
        type={isTextarea ? undefined : type}
        rows={isTextarea ? 4 : undefined}
        className={`
          w-full px-4 py-3
          bg-white border-2 border-cream-300
          rounded-xl
          text-gray-800 placeholder-gray-400
          outline-none
          transition-all duration-300
          focus:border-forest-600 focus:ring-2 focus:ring-forest-200
          hover:border-forest-400
          ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-200' : ''}
          ${isTextarea ? 'resize-none' : ''}
          ${inputClassName}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
          {error}
        </p>
      )}
    </div>
  );
}
