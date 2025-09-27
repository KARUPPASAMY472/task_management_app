import { useEffect, useState } from "react";

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(initialValues);
    setErrors({});
  }, [JSON.stringify(initialValues)]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;
    setValues((v) => ({ ...v, [name]: val }));
  }

  function handleSubmit(onValid) {
    return (e) => {
      e.preventDefault();
      const errs = validate ? validate(values) : {};
      setErrors(errs);
      if (Object.keys(errs).length === 0) onValid(values);
    };
  }

  return { values, errors, handleChange, handleSubmit, setValues };
}
