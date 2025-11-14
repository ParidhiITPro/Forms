"use client";

import React from "react";
import FieldWrapper from "../FieldWrapper";

const CommonDate = ({ label, name, register, error, ...rest }) => {
  return (
    <FieldWrapper label={label} error={error}>
      <input {...register(name)} type="date" {...rest} className="w-full rounded border px-3 py-2" />
    </FieldWrapper>
  )
}

export default CommonDate