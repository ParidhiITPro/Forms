"use client";

import React from "react";
import FieldWrapper from "../FieldWrapper";

const CommonSelect = ({ label, name, register, error, options = [], ...rest }) => {
  return (
    <FieldWrapper label={label} error={error}>
      <select {...register(name)} {...rest} className="w-full rounded border px-3 py-2">
        <option value="">-- Select --</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  )
}

export default CommonSelect