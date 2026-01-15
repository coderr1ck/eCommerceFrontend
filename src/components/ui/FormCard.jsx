function FormCard({ title, subtitle, children, className = '' }) {
  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      <div className="bg-surface rounded-lg shadow-lg p-8">
        {(title || subtitle) && (
          <div className="text-center mb-6">
            {title && (
              <h1 className="text-2xl font-bold text-text mb-2">{title}</h1>
            )}
            {subtitle && (
              <p className="text-muted">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export default FormCard;
