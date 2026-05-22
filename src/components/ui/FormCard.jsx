function FormCard({ title, subtitle, children, className = '' }) {
  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      <div className="bg-surface rounded-2xl shadow-soft border border-border/30 p-8 md:p-10">
        {(title || subtitle) && (
          <div className="text-center mb-8">
            {title && (
              <h1 className="text-2xl font-extrabold tracking-tight text-text mb-2">{title}</h1>
            )}
            {subtitle && (
              <p className="text-muted text-sm">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export default FormCard;
