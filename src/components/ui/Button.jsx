function Button({
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98]';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary-hover text-text-light shadow-md hover:shadow-lg focus:ring-primary',
    secondary: 'bg-secondary hover:bg-secondary-hover text-text-light shadow-md hover:shadow-lg focus:ring-secondary',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-text-light focus:ring-primary',
    ghost: 'text-text hover:bg-surface-hover focus:ring-primary',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm font-semibold',
    lg: 'px-8 py-3.5 text-base font-semibold',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
