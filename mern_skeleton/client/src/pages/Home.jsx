import profile from "../assets/profile2.png";

function Home() {
    return (
        <section className="hero">
            <h1>Welcome To My Portfolio</h1>
            <p>
                Hi, I'm Michael Borromeo. Welcome to my Personal Portfolio.
            </p>
            <br></br>
            <p>
                I am a Computer Programming student at Centennial College with a strong 
                interest in Web Development and Software Engineering. I enjoy developing 
                software and expanding my programming skills through languages such as 
                Python, C#, and Java. 
                <br></br><br></br>  
                I am passionate about building practical applications, 
                solving technical problems, and continuously developing my knowledge in 
                the field of software development and programming.
            </p>
            <br></br><br></br><br></br>
            <img
                src={profile}
                alt="Profile image"
                className="profile-image"
            />

        </section>
    );
}

export default Home;
