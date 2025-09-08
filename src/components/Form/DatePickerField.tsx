import { FC } from "react";
import DatePicker from "react-datepicker";

interface InputProps {
  label?: string;
  name: string;
  errors?: any;
  touched?: any;
  startDate?: any;
  endDate?: any;
  minDate?: any;
  maxDate?: any;
  onChange: any;
  placeholder: string;
  disabled?: any;
  dateFormat?: any;
}

const DatePickerField: FC<InputProps> = ({
  label,
  touched,
  name,
  errors,
  startDate,
  endDate,
  minDate,
  maxDate,
  placeholder,
  onChange,
  disabled,
  dateFormat,
}) => {
  return (
    <>
      <div
        className={`form_grider_wrap ${errors && touched ? "hasError" : ""}`}
      >
        {label && <label className="form_grider_wrap_label">{label}</label>}
        <DatePicker
          className="form_grider_wrap_field"
          selected={startDate}
          onChange={onChange}
          name={name}
          minDate={minDate}
          endDate={endDate}
          maxDate={maxDate}
          placeholderText={placeholder}
          disabled={disabled}
          dateFormat={dateFormat != undefined ? dateFormat : "yyyy-MM-dd"}
          autoComplete="off"
        />
        {errors && touched ? (
          <p className="form_grider_wrap_helper">{errors}</p>
        ) : null}
      </div>
    </>
  );
};

export default DatePickerField;
