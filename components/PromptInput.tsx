
import React from 'react';

interface PromptInputProps {
  id: string;
  label: string;
  description: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  required: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ id, label, description, value, onChange, placeholder, required }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-lg font-semibold text-slate-800 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <p className="text-sm text-slate-500 mb-2">{description}</p>
      <textarea
        id={id}
        name={id}
        rows={3}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-slate-100 border border-slate-300 rounded-lg p-3 text-slate-800 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 placeholder-slate-400"
      />
    </div>
  );
};

export default PromptInput;
