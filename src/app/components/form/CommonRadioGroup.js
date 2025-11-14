"use client";

import React from "react";
import FieldWrapper from "../FieldWrapper";

const CommonRadioGroup = ({ label, name, register, error, options = [] }) => {
  return (
    <FieldWrapper label={label} error={error}>
      <div className="flex gap-4">
        {options.map((o) => (
          <label key={o.value} className="inline-flex items-center gap-2">
            <input {...register(name)} type="radio" value={o.value} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </FieldWrapper>
  )
}

export default CommonRadioGroup