"use client";

import React from "react";
import FieldWrapper from "../FieldWrapper";

const commonInput = ({ label, name, register, error, type = "text", ...rest }) => {
  return (
    <FieldWrapper label={label} error={error}>
      <input
        {...register(name)}
        type={type}
        {...rest}
        className="w-full rounded border px-3 py-2"
      />
    </FieldWrapper>
  )
}

export default commonInput