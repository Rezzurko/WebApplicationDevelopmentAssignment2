
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API_URL from "../api";

const sections = {
    education: {
        endpoint: "/api/education",
        fields: ["title", "firstname", "lastname", "email", "completion", "description"]
    },
    projects: {
        endpoint: "/api/projects",
        fields: ["title", "firstname", "lastname", "email", "completion", "description"]
    },
    contacts: {
        endpoint: "/api/contacts",
        fields: ["firstname", "lastname", "phone", "email", "message"]
    }
};

function Admin() {
    const { user, token, isAdmin } = useAuth();

    const [selectedType, setSelectedType] = useState("education");
    const [records, setRecords] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({});
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const currentSection = sections[selectedType];

    const resetForm = () => {
        setEditingId(null);
        setFormData({});
    };

    const loadRecords = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}${currentSection.endpoint}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to load records.");
            }

            setRecords(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        resetForm();
        setSuccess("");
        loadRecords();
    }, [selectedType]);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleEdit = (record) => {
        const updatedData = {};

        currentSection.fields.forEach((field) => {
            if (field === "completion" && record[field]) {
                updatedData[field] = new Date(record[field])
                    .toISOString()
                    .slice(0, 10);
            } else {
                updatedData[field] = record[field] || "";
            }
        });

        setEditingId(record._id);
        setFormData(updatedData);
        setSuccess("");
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        const url = editingId
            ? `${API_URL}${currentSection.endpoint}/${editingId}`
            : `${API_URL}${currentSection.endpoint}`;

        try {
            const response = await fetch(url, {
                method: editingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to save record.");
            }

            setSuccess(editingId ? "Record updated successfully!" : "Record created successfully!");
            resetForm();
            await loadRecords();
        } catch (error) {
            setError(error.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) {
            return;
        }

        setError("");
        setSuccess("");

        try {
            const response = await fetch(`${API_URL}${currentSection.endpoint}/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to delete record.");
            }

            setSuccess("Record deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await loadRecords();
        } catch (error) {
            setError(error.message);
        }
    };

    if (!isAdmin) {
        return (
            <main className="page">
                <h1>Access Denied</h1>
                <p>You must be signed in as an administrator to access this page.</p>
            </main>
        );
    }

    return (
        <main className="page">
            <h1>Admin Dashboard</h1>

            <p>Welcome, {user?.name}!</p>

            <label>Manage Records</label>

            <select
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
            >
                <option value="education">Education</option>
                <option value="projects">Projects</option>
                <option value="contacts">Contacts</option>
            </select>

            <h2>{editingId ? "Edit Record" : "Add New Record"}</h2>

            <form onSubmit={handleSubmit}>
                {currentSection.fields.map((field) => (
                    <div key={field}>
                        <label>
                            {field.charAt(0).toUpperCase() + field.slice(1)}
                        </label>

                        {field === "description" || field === "message" ? (
                            <textarea
                                name={field}
                                value={formData[field] || ""}
                                onChange={handleChange}
                                required={field !== "message"}
                            />
                        ) : (
                            <input
                                type={field === "completion" ? "date" : field === "email" ? "email" : "text"}
                                name={field}
                                value={formData[field] || ""}
                                onChange={handleChange}
                                required={field !== "phone" && field !== "message"}
                            />
                        )}
                    </div>
                ))}

                <button type="submit">
                    {editingId ? "Update Record" : "Add Record"}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}
            </form>

            {success && <p>{success}</p>}
            {error && <p>{error}</p>}

            <h2>Existing {selectedType}</h2>

            {loading && <p>Loading records...</p>}

            {!loading && records.length === 0 && (
                <p>No records found.</p>
            )}

            {records.map((record) => (
                <section className="education-item" key={record._id}>
                    <h3>
                        {record.title || `${record.firstname} ${record.lastname}`}
                    </h3>

                    <p>{record.description || record.message || record.email}</p>

                    <button type="button" onClick={() => handleEdit(record)}>
                        Edit
                    </button>

                    <button type="button" onClick={() => handleDelete(record._id)}>
                        Delete
                    </button>
                </section>
            ))}
        </main>
    );
}

export default Admin;
