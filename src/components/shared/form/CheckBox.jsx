import React, { useState } from 'react';

const Checkbox = ({ label, onChange }) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    const newChecked = !checked;
    setChecked(newChecked);
    onChange(newChecked);
  };

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="w-4 h-4"
      />
      {label}
    </label>
  )
};

export default Checkbox;
