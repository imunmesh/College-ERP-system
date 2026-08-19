import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import SpecularButton from './SpecularButton';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon = null,
  className = '',
  type = 'button',
  onClick,
  ...props
}) => {
  if (variant === 'specular') {
    return (
      <SpecularButton
        size={size}
        disabled={disabled || isLoading}
        onClick={onClick}
        type={type}
        className={className}
        lineColor="#818cf8"
        baseColor="#4338ca"
        tint="#4f46e5"
        tintOpacity={0.85}
        textColor="#ffffff"
        {...props}
      >
        {isLoading ? (
          <>
            <LoadingSpinner size="sm" className="text-current" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {Icon && <Icon className="w-4 h-4 shrink-0" />}
            {children}
          </>
        )}
      </SpecularButton>
    );
  }

  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]';

  const variants = {
    primary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow focus:ring-indigo-500 border border-transparent dark:bg-indigo-600 dark:hover:bg-indigo-500',
    secondary: 'bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100 focus:ring-slate-400 border border-transparent',
    outline: 'bg-transparent hover:bg-indigo-50 text-indigo-600 border border-indigo-200 dark:border-indigo-800/60 dark:text-indigo-400 dark:hover:bg-indigo-950/40 focus:ring-indigo-500',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm focus:ring-rose-500 border border-transparent dark:bg-rose-600 dark:hover:bg-rose-500',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 dark:text-slate-300 dark:hover:bg-slate-800/60 focus:ring-slate-400'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2.5'
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <LoadingSpinner size="sm" className="text-current" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4 shrink-0" />}
          {children}
        </>
      )}
    </button>
  );
};

export default Button;
