import React from 'react';
import { ChangeEvent, FC } from 'react';
import Select, { components } from 'react-select';

interface InputProps {
  label?: string;
  value: any;
  name: string;
  placeholder: string;
  errors?: any;
  reference?: any;
  touched?: any;
  options: any;
  disabled?: boolean;
  onChange: any;
  defaultValue?: any;
  onBlur?: (e: ChangeEvent<HTMLInputElement>) => void;
  cls?: string;
  disableText?:string;
}

const SelectField: FC<InputProps> = ({
  label,
  name,
  errors,
  touched,
  options,
  placeholder,
  disabled,
  onChange,
  onBlur,
  reference,
  defaultValue,
  value,
  cls,
  disableText
}) => {
  return (
    <>
      <div
        className={`form_grider_wrap ${errors && touched ? 'hasError' : ''} ${disabled ? 'hasDisabled' : ''} ${cls}`}
      >
        {label && <label className="form_grider_wrap_label">{label}</label>}

        <Select
          ref={reference}
          value={value}
          className="form_grider_wrap_field select_field"
          classNamePrefix="react-select"
          placeholder={placeholder}
          onChange={onChange}
          options={options}
          defaultValue={defaultValue}
          isDisabled={disabled}
          isSearchable
        />
        {errors && touched ? (
          <p className="form_grider_wrap_helper">{errors}</p>
        ) : null}
        {disableText != '' ? <p className="form_grider_wrap_helper">{disableText}</p> : ''}
      </div>
    </>
  );
};

export default SelectField;
