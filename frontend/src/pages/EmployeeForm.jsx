import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EmployeeForm() {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        position: "",
        salary: "",
        date_of_joining: "",
        department: "",
        profile_picture: null
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    useEffect(() => {
        if (isEditing) {
            const fetchEmployee = async () => {
                try {
                    const response = await API.get(`/emp/employees/${id}`);
                    const employee = response.data;

                    setFormData({
                        first_name: employee.first_name || "",
                        last_name: employee.last_name || "",
                        email: employee.email || "",
                        position: employee.position || "",
                        salary: employee.salary ?? "",
                        date_of_joining: employee.date_of_joining
                            ? employee.date_of_joining.split("T")[0]
                            : "",
                        department: employee.department || "",
                        profile_picture: null
                    });
                } catch (error) {
                    setError(error.response?.data?.message || "Unable to load employee.");
                }
            };

            fetchEmployee();
        }
    }, [id, isEditing]);

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };

    const handleFileChange = (event) => {
        setFormData({
            ...formData,
            profile_picture: event.target.files[0]
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const employeeData = {
                first_name: formData.first_name,
                last_name: formData.last_name,
                email: formData.email,
                position: formData.position,
                salary: Number(formData.salary),
                date_of_joining: formData.date_of_joining,
                department: formData.department
            };

            let employeeId = id;

            if (isEditing) {
                await API.put(`/emp/employees/${id}`, employeeData);
            } else {
                const response = await API.post("/emp/employees", employeeData);
                employeeId = response.data.employee?._id || response.data._id || response.data.data?._id;
            }

            if (formData.profile_picture && employeeId) {
                const imageData = new FormData();
                imageData.append("profile_picture", formData.profile_picture);

                await API.post(
                    `/emp/employees/${employeeId}/profile-picture`,
                    imageData
                );
            }

            navigate("/dashboard");
        } catch (error) {
            setError(error.response?.data?.message || "Unable to save employee.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>{isEditing ? "Edit Employee" : "Add Employee"}</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>First Name</label>
                    <input name="first_name" value={formData.first_name} onChange={handleChange} required />
                </div>

                <div>
                    <label>Last Name</label>
                    <input name="last_name" value={formData.last_name} onChange={handleChange} required />
                </div>

                <div>
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>

                <div>
                    <label>Position</label>
                    <input name="position" value={formData.position} onChange={handleChange} required />
                </div>

                <div>
                    <label>Salary</label>
                    <input type="number" name="salary" value={formData.salary} onChange={handleChange} required />
                </div>

                <div>
                    <label>Date of Joining</label>
                    <input type="date" name="date_of_joining" value={formData.date_of_joining} onChange={handleChange} required />
                </div>

                <div>
                    <label>Department</label>
                    <input name="department" value={formData.department} onChange={handleChange} required />
                </div>

                <div>
                    <label>Profile Picture</label>
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileChange}
                    />
                </div>

                {error && <p>{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : isEditing ? "Update Employee" : "Add Employee"}
                </button>

                <button type="button" onClick={() => navigate("/dashboard")}>
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default EmployeeForm;