import restaurant from "../assets/restaurant.png";

function Projects() {
    const projects = [
        {
            title: "Restaurant Website",
            image: restaurant,
            description:
                "A restaurant website created using HTML and CSS. I created this in my first semester of college to learn the basics of web development.",
            link: "/IndividualAssignment/IndividualAssignment/Homepage.html"
        }
    ];

    return (
        <main className="page">

            <h1>My Projects</h1>

            <div className="projects">

                {projects.map((project) => (
                    <div className="project-card" key={project.title}>

                        <img
                            src={project.image}
                            alt={project.title}
                        />

                        <h2>{project.title}</h2>

                        <p>{project.description}</p>

                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View Website
                        </a>

                    </div>
                ))}

            </div>

        </main>
    );
}

export default Projects;