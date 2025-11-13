"use client";
import React from "react";
import { useForm } from "react-hook-form";

export default function MyForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      type: "",
      deadline: "",
      priority: "Medium",
      status: "Pending",
    },
  });

  const onSubmit = (data) => {
    alert("Data received");
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6 space-y-6"
        noValidate
      >
        <h2 className="text-2xl font-semibold text-gray-800">Task Manager</h2>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("title", { required: true, minLength: 2, maxLength: 20 })}
            className={`block w-full rounded-md border px-3 py-2 shadow-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.title ? "border-red-400" : "border-gray-200"
            }`}
            placeholder="Enter task title"
            aria-invalid={errors.title ? "true" : "false"}
          />
          {errors.title?.type === "required" && (
            <p className="mt-1 text-sm text-red-600">Enter the Title of the Task</p>
          )}
          {errors.title?.type === "minLength" && (
            <p className="mt-1 text-sm text-red-600">Title must contain at least 2 characters</p>
          )}
          {errors.title?.type === "maxLength" && (
            <p className="mt-1 text-sm text-red-600">Title can have max 20 characters</p>
          )}
        </div>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            {...register("description", { required: true, minLength: 20, maxLength: 250 })}
            className={`block w-full rounded-md border px-3 py-2 text-gray-700 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.description ? "border-red-400" : "border-gray-200"
            }`}
            placeholder="Describe the task (min 20 characters)"
            aria-invalid={errors.description ? "true" : "false"}
          />
          {errors.description?.type === "required" && (
            <p className="mt-1 text-sm text-red-600">Enter the Description of the Task</p>
          )}
          {errors.description?.type === "minLength" && (
            <p className="mt-1 text-sm text-red-600">Description must contain at least 20 characters</p>
          )}
          {errors.description?.type === "maxLength" && (
            <p className="mt-1 text-sm text-red-600">Description can have max 250 characters</p>
          )}
        </div>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Task Type</label>
          <select
            {...register("type", { required: true })}
            className={`block w-full rounded-md border px-3 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
              errors.type ? "border-red-400" : "border-gray-200"
            }`}
            aria-invalid={errors.type ? "true" : "false"}
            defaultValue=""
          >
            <option value="">Select...</option>
            <option value="React">React</option>
            <option value="Redux">Redux</option>
            <option value="Hooks">Hooks</option>
            <option value="API Integration">API Integration</option>
            <option value="Other">Other</option>
          </select>
          {errors.type?.type === "required" && (
            <p className="mt-1 text-sm text-red-600">Please choose a task type</p>
          )}
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
            <input
              type="date"
              {...register("deadline", { required: true })}
              className={`block w-full rounded-md border px-3 py-2 text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                errors.deadline ? "border-red-400" : "border-gray-200"
              }`}
              aria-invalid={errors.deadline ? "true" : "false"}
            />
            {errors.deadline?.type === "required" && (
              <p className="mt-1 text-sm text-red-600">Please enter the deadline</p>
            )}
          </div>

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
            <div className="flex items-center gap-4">
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  {...register("priority")}
                  value="Low"
                  className="h-4 w-4"
                />
                <span className="text-sm text-gray-700">Low</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  {...register("priority")}
                  value="Medium"
                  className="h-4 w-4"
                  defaultChecked
                />
                <span className="text-sm text-gray-700">Medium</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  {...register("priority")}
                  value="High"
                  className="h-4 w-4"
                />
                <span className="text-sm text-gray-700">High</span>
              </label>
            </div>
          </div>
        </div>

        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <input
            type="text"
            {...register("status")}
            defaultValue="Pending"
            readOnly
            className="block w-full rounded-md border px-3 py-2 bg-gray-100 text-gray-700 border-gray-200"
          />
        </div>

        
        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            className="px-5 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
