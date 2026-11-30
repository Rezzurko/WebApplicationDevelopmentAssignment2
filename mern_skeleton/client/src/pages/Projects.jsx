
import { useEffect, useState } from "react";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch("/api/projects");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Unable to load projects.");
                }

                setProjects(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <main className="page">
            <h1>My Projects</h1>

            {loading && <p>Loading projects...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && projects.length === 0 && (
                <p>No projects available.</p>
            )}

            <div className="projects">
                {projects.map((project) => (
                    <div className="project-card" key={project._id}>
                        <h2>{project.title}</h2>

                        <p>{project.description}</p>

                        <p>
                            {project.completion
                                ? new Date(project.completion).toLocaleDateString()
                                : ""}
                        </p>
                    </div>
                ))}
            </div>
        </main>
    );
}

export default Projects;
