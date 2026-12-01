import { useEffect, useState } from "react"
import type { TaskResponse } from "../../types/Task"
import { tasksApi } from "../../api/tasks"
import TaskCard from "../../components/TaskCard"
import { Link } from "react-router-dom"

export default function Tasks() {
    const [tasks, setTasks] = useState<TaskResponse[]>()
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const findAll = async () => {
            try {
                const tasks = await tasksApi.getAll()
                setTasks(tasks)
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        findAll()
    }, [])

    if (loading) {
        return <p>Loading...</p>
    }
    
    return (
        <div>
            <h1 className="font-bold text-2xl p-4 shadow-md">Tasks</h1>
            <div className="flex items-center justify-center p-4">
                <Link 
                    to="/tasks/new" 
                    className="inline-flex items-center rounded-lg border border-green-500 bg-green-500 px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-green-600 hover:bg-green-600">
                    New Task
                </Link>
            </div>
            <div className="p-4">
                {tasks?.map(task => (
                    <TaskCard key={task.id} task={task}/>
                ))}
            </div>
        </div>
    )
}