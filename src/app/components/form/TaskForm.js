"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import CommonInput from "./CommonInput";
import CommonTextarea from "./CommonTextarea";
import CommonSelect from "./CommonSelect";
import CommonDate from "./CommonDate";
import CommonRadioGroup from "./CommonRadioGroup";
import FieldWrapper from "../FieldWrapper";

const schema = yup.object({
  title: yup.string().required("Task title is required"),
  description: yup
    .string()
    .required("Task description is required")
    .min(20, "Description must be at least 20 characters"),
  taskType: yup.string().required("Select a task type"),
  deadline: yup
    .string()
    .nullable()
    .test("is-date", "Invalid date", (v) => !v || !isNaN(Date.parse(v))),
  priority: yup.string().required("Select priority"),
  status: yup.string().required(),
});

const TaskForm = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      taskType: "",
      deadline: "",
      priority: "",
      status: "Pending",
    },
  });

  const onSubmit = (data) => {
    alert("Data received - Check console")
    console.log("Form submitted:", data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-gray-700">
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6 space-y-6"
      noValidate
    >
      <h2 className="text-2xl font-semibold mb-4">Create Task</h2>

      <CommonInput label="Task Title" name="title" register={register} error={errors.title?.message} />

      <CommonTextarea
        label="Task Description"
        name="description"
        register={register}
        error={errors.description?.message}
        rows={5}
      />

      <CommonSelect
        label="Task Type"
        name="taskType"
        register={register}
        error={errors.taskType?.message}
        options={[
          { value: "React", label: "React" },
          { value: "Redux", label: "Redux" },
          { value: "Hooks", label: "Hooks" },
          { value: "API Integration", label: "API Integration" },
          { value: "Styling", label: "Styling" },
        ]}
      />

      <CommonDate label="Deadline" name="deadline" register={register} error={errors.deadline?.message} />

      <CommonRadioGroup
        label="Priority"
        name="priority"
        register={register}
        error={errors.priority?.message}
        options={[
          { value: "Low", label: "Low" },
          { value: "Medium", label: "Medium" },
          { value: "High", label: "High" },
        ]}
      />

      <FieldWrapper label="Status" error={errors.status?.message}>
        
        <input
          {...register("status")}
          type="text"
          readOnly
          className="w-full rounded border px-3 py-2 bg-gray-100"
        />
      </FieldWrapper>

      <div className="flex items-center gap-3 mt-4">
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white transition delay-150 hover:bg-indigo-700 ">
          Submit
        </button>

      </div>
    </form></div>
  )
}

export default TaskForm