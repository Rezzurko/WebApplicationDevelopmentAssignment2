
import { useEffect, useState } from "react";

function Education() {
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEducation = async () => {
            try {
                const response = await fetch("/api/education");
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "Unable to load education.");
                }

                setEducation(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchEducation();
    }, []);

    return (
        <main className="page">
            <h1>Education</h1>

            {loading && <p>Loading education...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && education.length === 0 && (
                <p>No education records available.</p>
            )}

            {education.map((item) => (
                <section className="education-item" key={item._id}>
                    <h2>{item.title}</h2>

                    <p>{item.description}</p>

                    <p>
                        {item.completion
                            ? new Date(item.completion).toLocaleDateString()
                            : ""}
                    </p>
                </section>
            ))}
        </main>
    );
}

export default Education;
