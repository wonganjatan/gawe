import { Link, useNavigate } from "react-router-dom"
import { useAuthContext } from "../../context/AuthContext"
import { useForm } from "react-hook-form"
import type { ProjectCreateForm } from "../../types/Project"
import { projectsApi } from "../../api/projects"

const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700"
const errorClass = "mt-1.5 text-xs text-red-600"

export default function ProjectCreate() {
    const { loggedInUser } = useAuthContext()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        setError,
        getValues,
        formState: { errors, isSubmitting }
    } = useForm<ProjectCreateForm>()

    const onSubmit = async (data: ProjectCreateForm) => {
        try {
            const payload = {
                ...data,
                ownerId: Number(loggedInUser?.id),
                startDate: new Date(data.startDate).toISOString(),
                dueDate: new Date(data.dueDate).toISOString()
            }

            await projectsApi.create(payload)
            navigate("/")
        } catch (error) {
            console.error(error)
            setError("root", { message: "Failed to create project. Please try again" })
        }
    }

    return (
        <main className="flex-1 bg-slate-50 p-6 lg:p-8">
            <div className="mx-auto w-full max-w-xl">
                <header className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                        Create project
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Set up a new project and choose when it starts and ends.
                    </p>
                </header>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                    <div>
                        <label htmlFor="name" className={labelClass}>
                            Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="name"
                            className={inputClass}
                            placeholder="Website redesign"
                            {...register("name", {
                                required: "Project name is required",
                            })}
                        />
                        {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="description" className={labelClass}>
                            Description
                        </label>
                        <textarea
                            id="description"
                            rows={3}
                            className={`${inputClass} resize-none`}
                            placeholder="What is this project about?"
                            {...register("description")}
                        />
                        {errors.description && (
                            <p className={errorClass}>{errors.description.message}</p>
                        )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="startDate" className={labelClass}>
                                Start date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="datetime-local"
                                id="startDate"
                                className={inputClass}
                                {...register("startDate", {
                                    required: "Start date is required"
                                })}
                            />
                            {errors.startDate && (
                                <p className={errorClass}>{errors.startDate.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="dueDate" className={labelClass}>
                                Due date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="datetime-local"
                                id="dueDate"
                                className={inputClass}
                                {...register("dueDate", {
                                    required: "Due date is required",
                                    validate: value => {
                                        const start = getValues("startDate")
                                        if (new Date(value) <= new Date(start)) {
                                            return "Due date must be after the start date"
                                        }
                                        return true
                                    }
                                })}
                            />
                            {errors.dueDate && (
                                <p className={errorClass}>{errors.dueDate.message}</p>
                            )}
                        </div>
                    </div>

                    {errors.root && (
                        <p
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
                        >
                            {errors.root.message}
                        </p>
                    )}

                    <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
                        <Link
                            to="/projects"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Creating..." : "Create project"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}