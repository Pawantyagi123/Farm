import React, { useEffect } from "react";
import Select from "react-select";

const MultiSelect = (props) => {
  const isDisabled = props?.isDisabled ? props?.isDisabled[0] === "on" : false;

  useEffect(() => {
    if (props?.setStateList) {
      props.setStateList(props.value);
    }
  }, [props.value]);

  const handleChange = (value) => {
    props.onChange(props.type, value);
    if (props.extra_value) {
      props.extra_value((prev) => ({ ...prev, [props.type]: value }));
    }
  };

  return (
    <>
      <Select
        id={props?.name}
        options={props?.options}
        isMulti={props?.isMulti === true} // ✅ only multi when true
        onChange={handleChange}
        isDisabled={isDisabled}
        value={props?.value}
        className="text-gray-800"
      />
      {!!props.error && props.touched && (
        <div className="text-red-500 text-xs mt-1">{props.error}</div>
      )}
    </>
  );
};

export default MultiSelect;
