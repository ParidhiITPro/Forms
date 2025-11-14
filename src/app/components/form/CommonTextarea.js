"use client";

import React from "react";
import FieldWrapper from "../FieldWrapper";

const commonTextarea = ({ label, name, register, error, rows = 4, ...rest }) => {
  return (
    <FieldWrapper label={label} error={error}>
      <textarea
        {...register(name)}
        rows={rows}
        {...rest}
        className="w-full rounded border px-3 py-2"
      />
    </FieldWrapper>
  )
}

export default commonTextarea