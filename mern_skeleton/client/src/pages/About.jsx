import profile from "../assets/profile.jpg";

function About() {
    return (
        <main className="page">
            <h1>About Me</h1>

            <img
                src={profile}
                alt="Professional headshot"
                className="profile-image"
            />

            <h2>Michael Borromeo</h2>

            <p>
                I am a college student interested in software development,
                programming, web development, and technology. I enjoy
                solving problems and developing practical applications.
            </p>

            <a
                href="/Michael-Borromeo-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
            >
                View My Resume
            </a>
        </main>
    );
}

export default About;