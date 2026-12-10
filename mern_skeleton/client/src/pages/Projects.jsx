
import { useEffect, useState } from "react";
import API_URL from "../api";
import "./Projects.css";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch(`${API_URL}/api/projects`);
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

    const preferredProjects = ["MyPortfolio", "FridgeRescue"];

    const displayedProjects = projects
        .filter((project) => preferredProjects.includes(project.title))
        .sort(
            (a, b) =>
                preferredProjects.indexOf(a.title) -
                preferredProjects.indexOf(b.title)
        );

    return (
        <main className="page projects-page">
            <h1>My Projects</h1>

            {loading && <p>Loading projects...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && displayedProjects.length === 0 && (
                <p>No projects available.</p>
            )}

            <div className="projects">
                {displayedProjects.map((project) => (
                    <div className="project-card" key={project._id}>
                        <h2>{project.title}</h2>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <p className="project-completion">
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
