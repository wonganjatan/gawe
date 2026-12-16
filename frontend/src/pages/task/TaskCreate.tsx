import { Link, useNavigate } from "react-router-dom"
import { useAuthContext } from "../../context/AuthContext"
import type { TaskCreateForm } from "../../types/Task"
import { useForm } from "react-hook-form"
import { tasksApi } from "../../api/tasks"

const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700"
const errorClass = "mt-1.5 text-xs text-red-600"

export default function TaskCreate() {
    const { loggedInUser } = useAuthContext()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<TaskCreateForm>()

    const onSubmit = async (data: TaskCreateForm) => {
        try {
            const payload = {
                ...data,
                ownerId: loggedInUser?.id
            }

            await tasksApi.create(payload)
            navigate("/")
        } catch (error) {
            console.error(error)
            setError("root", { message: "Failed to create task. Please try again" })
        }
    }

    return (
        <main className="flex-1 bg-slate-50 p-6 lg:p-8">
            <div className="mx-auto w-full max-w-xl">
                <header className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                        Create task
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Add a task to a project and optionally assign it to someone.
                    </p>
                </header>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                    <div>
                        <label htmlFor="title" className={labelClass}>
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            className={inputClass}
                            placeholder="Fix login bug"
                            {...register("title", { required: "Title is required" })}
                        />
                        {errors.title && <p className={errorClass}>{errors.title.message}</p>}
                    </div>

                    <div>
                        <label htmlFor="description" className={labelClass}>
                            Description
                        </label>
                        <textarea
                            id="description"
                            rows={3}
                            className={`${inputClass} resize-none`}
                            placeholder="Add some details"
                            {...register("description")}
                        />
                        {errors.description && (
                            <p className={errorClass}>{errors.description.message}</p>
                        )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="status" className={labelClass}>
                                Status
                            </label>
                            <select id="status" className={inputClass} {...register("status")}>
                                <option value="Todo">To do</option>
                                <option value="InProgress">In Progress</option>
                                <option value="Done">Done</option>
                            </select>
                            {errors.status && <p className={errorClass}>{errors.status.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="priority" className={labelClass}>
                                Priority
                            </label>
                            <select id="priority" className={inputClass} {...register("priority")}>
                                <option value="">None</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                            {errors.priority && (
                                <p className={errorClass}>{errors.priority.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="projectId" className={labelClass}>
                                Project ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                id="projectId"
                                className={inputClass}
                                placeholder="e.g. 3"
                                {...register("projectId", { required: "Project ID is required" })}
                            />
                            {errors.projectId && (
                                <p className={errorClass}>{errors.projectId.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="assignedId" className={labelClass}>
                                Assigned to (User ID)
                            </label>
                            <input
                                type="number"
                                id="assignedId"
                                className={inputClass}
                                placeholder="Optional"
                                {...register("assignedId")}
                            />
                            {errors.assignedId && (
                                <p className={errorClass}>{errors.assignedId.message}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="dueDate" className={labelClass}>
                            Due date
                        </label>
                        <input
                            type="datetime-local"
                            id="dueDate"
                            className={inputClass}
                            {...register("dueDate")}
                        />
                        {errors.dueDate && <p className={errorClass}>{errors.dueDate.message}</p>}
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
                            to="/tasks"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting ? "Creating..." : "Create task"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}