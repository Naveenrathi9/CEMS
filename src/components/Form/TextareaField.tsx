import { ChangeEvent, FC } from 'react';
import { handleCopyPaste } from '@/config/globalUtils';

interface InputProps {
  label?: string;
  name: string;
  placeholder: string;
  errors?: any;
  touched?: any;
  disabled?: boolean;
  onChange: any;
  value:any;
  maxLength?: number;
  onKeyDown?:any,
}

const TextareaField: FC<InputProps> = ({
  label,
  name,
  touched,
  placeholder,
  errors,
  disabled,
  onChange,
  value,
  maxLength,
  onKeyDown,
}) => {
  return (
    <>
      <div
        className={`form_grider_wrap ${errors && touched ? 'hasError' : ''}`}
      >
        {label && <label className="form_grider_wrap_label">{label}</label>}
        <textarea
          id={label}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onKeyDown={onKeyDown}
          maxLength={maxLength}
          className="form_grider_wrap_field textarea"
        ></textarea>
        {errors && touched ? (
          <p className="form_grider_wrap_helper">{errors}</p>
        ) : null}
      </div>
    </>
  );
};

export default TextareaField;
