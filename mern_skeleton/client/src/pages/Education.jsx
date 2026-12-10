
import { useEffect, useState } from "react";
import API_URL from "../api";
import "./Education.css";

function Education() {
    const [education, setEducation] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEducation = async () => {
            try {
                const response = await fetch(`${API_URL}/api/education`);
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

    const preferredEducation = [
        "Computer Programming",
        "Ontario Secondary School Diploma",
        "FridgeRescue"
    ];

    const displayedEducation = preferredEducation
        .map((title) => education.find((item) => item.title === title))
        .filter(Boolean);

    return (
        <main className="page education-page">
            <h1>Education</h1>

            {loading && <p>Loading education...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && displayedEducation.length === 0 && (
                <p>No education records available.</p>
            )}

            <div className="education-list">
                {displayedEducation.map((item) => (
                    <section className="education-card" key={item._id}>
                        <h2>{item.title}</h2>

                        <p className="education-description">
                            {item.description}
                        </p>

                        <p className="education-completion">
                            {item.completion
                                ? new Date(item.completion).toLocaleDateString()
                                : ""}
                        </p>
                    </section>
                ))}
            </div>
        </main>
    );
}

export default Education;
