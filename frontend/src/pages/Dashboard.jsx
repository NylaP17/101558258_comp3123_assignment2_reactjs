import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const { logout } = useAuth();
    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            const response = await API.get("/emp/employees");
            setEmployees(response.data);
            setError("");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to load employees.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSearch = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (!searchTerm.trim()) {
                await fetchEmployees();
                return;
            }

            const response = await API.get("/emp/employees/search", {
                params: { q: searchTerm }
            });

            setEmployees(response.data);
        } catch (error) {
            setError(error.response?.data?.message || "Search failed.");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmed) return;

        try {
            await API.delete("/emp/employees", {
                params: { eid: id }
            });

            setEmployees((current) =>
                current.filter((employee) => employee._id !== id)
            );
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete employee.");
        }
    };

    return (
        <main className="dashboard-container">
            <header className="dashboard-header">
                <h1>Employee Management Dashboard</h1>

                <button className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </header>

            <section className="employee-section">
                <div className="employee-toolbar">
                    <div>
                        <h2>Manage Employees</h2>
                        <p>View and manage your employees</p>
                    </div>

                    <div className="toolbar-actions">
                        <form className="search-form" onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Search employees..."
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(event.target.value)
                                }
                            />

                            <button type="submit">Search</button>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    fetchEmployees();
                                }}
                            >
                                Clear
                            </button>
                        </form>

                        <button
                            className="add-button"
                            onClick={() => navigate("/employees/add")}
                        >
                            + Add Employee
                        </button>
                    </div>
                </div>

                {loading && <p className="status-message">Loading employees...</p>}
                {error && <p className="error-message">{error}</p>}

                {!loading && !error && employees.length === 0 && (
                    <p className="status-message">No employees found.</p>
                )}

                {!loading && employees.length > 0 && (
                    <div className="employee-table-wrapper">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Photo</th>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Email</th>
                                    <th>Position</th>
                                    <th>Department</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map((employee) => (
                                    <tr key={employee._id}>
                                        <td>
                                            {employee.profile_picture ? (
                                                <img
                                                    className="employee-photo"
                                                    src={`http://localhost:3000/uploads/${employee.profile_picture}`}
                                                    alt={`${employee.first_name} ${employee.last_name}`}
                                                />
                                            ) : (
                                                "No photo"
                                            )}
                                        </td>
                                        <td>{employee.first_name}</td>
                                        <td>{employee.last_name}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.position}</td>
                                        <td>{employee.department}</td>
                                        <td>
                                            <div className="employee-actions">
                                                <button
                                                    className="edit-button"
                                                    onClick={() =>
                                                        navigate(`/employees/edit/${employee._id}`)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="delete-button"
                                                    onClick={() =>
                                                        handleDelete(employee._id)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </main>
    );
}

export default Dashboard;