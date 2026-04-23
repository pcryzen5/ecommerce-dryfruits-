/**
 * Button Component - Reusable button with variants
 */
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-forest-800 hover:bg-forest-700 text-white shadow-lg hover:shadow-xl',
  secondary: 'bg-wood-500 hover:bg-wood-600 text-white shadow-lg hover:shadow-xl',
  outline: 'border-2 border-forest-800 text-forest-800 hover:bg-forest-800 hover:text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-lg',
  ghost: 'text-forest-800 hover:bg-forest-50',
  cream: 'bg-cream-200 hover:bg-cream-300 text-forest-800',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold rounded-xl
        transition-all duration-300 ease-out
        transform active:scale-[0.97]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        cursor-pointer
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
