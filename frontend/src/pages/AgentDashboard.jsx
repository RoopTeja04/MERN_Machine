import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AgentDashboard = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) navigate("/agent-login");
        fetchTasks();
    }, [navigate]);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:5000/api/files/my-list", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTasks(res.data);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/agent-login");
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">My Assigned Tasks</h1>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1 rounded">Logout</button>
            </div>

            {loading ? (
                <p className="text-gray-500">Loading tasks...</p>
            ) : (
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">First Name</th>
                            <th className="border p-2">Phone</th>
                            <th className="border p-2">Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((t, i) => (
                            <tr key={i}>
                                <td className="border p-2">{t.FirstName}</td>
                                <td className="border p-2">{t.Phone}</td>
                                <td className="border p-2">{t.Notes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default AgentDashboard;