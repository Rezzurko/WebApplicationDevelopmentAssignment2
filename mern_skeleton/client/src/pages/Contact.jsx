
import { useState } from "react";
import API_URL from "../api";

function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        try {
            const response = await fetch(`${API_URL}/api/contacts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    firstname: formData.firstName,
                    lastname: formData.lastName,
                    phone: formData.phone,
                    email: formData.email,
                    message: formData.message
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to submit your message.");
            }

            setSuccess("Thank you! Your message has been submitted.");

            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                email: "",
                message: ""
            });
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <main className="page">
            <h1>Contact Me</h1>

            <form onSubmit={handleSubmit}>
                <label>First Name</label>
                <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />

                <label>Last Name</label>
                <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                />

                <label>Phone Number</label>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Message</label>
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Send Message
                </button>
            </form>

            {success && <p>{success}</p>}
            {error && <p>{error}</p>}
        </main>
    );
}

export default Contact;
