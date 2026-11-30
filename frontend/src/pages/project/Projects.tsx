import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../types/Project";
import { projectsApi } from "../../api/projects";
import ProjectCard from "../../components/ProjectCard";

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>()
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const findAll = async () => {
            try {
                const projects = await projectsApi.getAll()
                setProjects(projects)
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
            <h1 className="font-bold text-2xl p-4 shadow-md">Projects</h1>
            <div className="flex items-center justify-center p-4">
                <Link 
                    to="/projects/new" 
                    className="inline-flex items-center rounded-lg border border-green-500 bg-green-500 px-4 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-green-600 hover:bg-green-600">
                    New Project
                </Link>
            </div>
            <div className="p-4">
                {projects?.map(project => (
                    <ProjectCard key={project.id} project={project}/>
                ))}
            </div>
        </div>
    )
}