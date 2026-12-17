import React, { useState } from "react"
import type { Task, TaskResponse } from "../types/Task"
import { tasksApi } from "../api/tasks"
import { Link } from "react-router-dom"

interface Props {
    task: TaskResponse
    onStatusChange?: (taskId: TaskResponse["id"], status: TaskResponse["status"]) => void
}

const taskPriority: Record<NonNullable<Task["priority"]>, { style: string }> = {
    Low: { style: "bg-slate-100 text-slate-600" },
    Medium: { style: "bg-amber-50 text-amber-700" },
    High: { style: "bg-red-50 text-red-700" }
}

export default function TaskCard({ task, onStatusChange }: Props) {
    const [status, setStatus] = useState<TaskResponse["status"]>(task.status)

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value as Task["status"]
        const previousStatus = status

        setStatus(newStatus)
        onStatusChange?.(task.id, newStatus)

        try {
            await tasksApi.updateStatus(task.id, newStatus)
        } catch (error) {
            console.error(error)
            setStatus(previousStatus)
            onStatusChange?.(task.id, previousStatus)
        }
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
            <div className="mb-2 flex items-center justify-between gap-2">
                {task.priority ? (
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${taskPriority[task.priority].style}`}>
                        {task.priority}
                    </span>
                ) : (
                    <span />
                )}
                {task.dueDate && (
                    <span className="text-xs text-slate-400">
                        Due {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                )}
            </div>

            <Link
                to={`/tasks/${task.id}`}
                className="block text-sm font-semibold leading-snug text-slate-900 transition-colors hover:text-indigo-600"
            >
                {task.title}
            </Link>

            <div className="mt-3 border-t border-slate-100 pt-3">
                <select
                    value={status}
                    onChange={handleChange}
                    aria-label="Task status"
                    className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                >
                    <option value="Todo">To do</option>
                    <option value="InProgress">In Progress</option>
                    <option value="Done">Done</option>
                </select>
            </div>
        </div>
    )
}