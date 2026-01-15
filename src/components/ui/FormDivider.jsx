function FormDivider({ text = 'OR' }) {
  return (
    <div className="flex items-center my-6">
      <div className="flex-1 border-t border-border"></div>
      <span className="px-4 text-sm text-muted">{text}</span>
      <div className="flex-1 border-t border-border"></div>
    </div>
  );
}

export default FormDivider;
