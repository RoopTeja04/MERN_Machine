import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [agents, setAgents] = useState([]);
    const [data, setData] = useState([]);
    const [newAgent, setNewAgent] = useState({ name: "", email: "", phone: "", password: "" });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);

    const token = localStorage.getItem("token");
    const api = axios.create({ baseURL: "http://localhost:5000/api", headers: { Authorization: `Bearer ${token}` } });

    // Redirect if not logged in
    useEffect(() => {
        if (!token) navigate("/");
        fetchAgents();
        fetchData();
    }, [navigate]);

    // Fetch all agents
    const fetchAgents = async () => {
        setLoading(true);
        try {
            const res = await api.get("/agents");
            setAgents(res.data);
        } finally {
            setLoading(false);
        }
    };

    // Fetch all distributed data
    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await api.get("/files/all");
            setData(res.data);
        } finally {
            setLoading(false);
        }
    };

    // Add agent
    const handleAddAgent = async (e) => {
        e.preventDefault();
        setUploading(true);
        try {
            await api.post("/agents", newAgent);
            setNewAgent({ name: "", email: "", phone: "", password: "" });
            fetchAgents();
        } finally {
            setUploading(false);
        }
    };

    // Upload file
    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return alert("Please select a file first!");
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            await api.post("/files/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
            setFile(null);
            fetchData();
        } finally {
            setUploading(false);
        }
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    // Delete agent
    const handleDeleteAgent = async (id) => {
        if (!window.confirm("Are you sure you want to delete this agent?")) return;
        setUploading(true);
        try {
            await api.delete(`/agents/${id}`);
            fetchAgents();
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1 rounded">Logout</button>
            </div>

            {/* Add Agent */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Add Agent</h2>
                <form onSubmit={handleAddAgent} className="flex gap-2 flex-wrap">
                    <input className="border p-2" placeholder="Name" value={newAgent.name} onChange={(e) => setNewAgent({ ...newAgent, name: e.target.value })} />
                    <input className="border p-2" placeholder="Email" value={newAgent.email} onChange={(e) => setNewAgent({ ...newAgent, email: e.target.value })} />
                    <input className="border p-2" placeholder="Phone" value={newAgent.phone} onChange={(e) => setNewAgent({ ...newAgent, phone: e.target.value })} />
                    <input className="border p-2" placeholder="Password" type="password" value={newAgent.password} onChange={(e) => setNewAgent({ ...newAgent, password: e.target.value })} />
                    <button disabled={uploading} className="bg-blue-500 text-white px-4">
                        {uploading ? "Adding..." : "Add"}
                    </button>
                </form>
            </section>

            {/* Manage Agents */}
            <h2 className="text-xl font-semibold mt-6 mb-2">Manage Agents</h2>
            {loading ? <p className="text-gray-500">Loading agents...</p> : (
                <table className="w-full border mb-6">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Email</th>
                            <th className="border p-2">Phone</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {agents.map((agent) => (
                            <tr key={agent._id}>
                                <td className="border p-2">{agent.name}</td>
                                <td className="border p-2">{agent.email}</td>
                                <td className="border p-2">{agent.phone}</td>
                                <td className="border p-2">
                                    <button onClick={() => handleDeleteAgent(agent._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* Upload CSV */}
            <section className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Upload CSV/XLSX</h2>
                <form onSubmit={handleUpload} className="flex gap-2">
                    <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                    <button disabled={uploading} className="bg-green-500 text-white px-4">
                        {uploading ? "Uploading..." : "Upload"}
                    </button>
                </form>
            </section>

            {/* Distributed Data */}
            <section>
                <h2 className="text-xl font-semibold mb-2">Distributed Data</h2>
                {loading ? <p className="text-gray-500">Loading data...</p> : (
                    <table className="w-full border">
                        <thead>
                            <tr className="bg-gray-200">
                                <th className="border p-2">First Name</th>
                                <th className="border p-2">Phone</th>
                                <th className="border p-2">Notes</th>
                                <th className="border p-2">Agent</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, idx) => (
                                <tr key={idx}>
                                    <td className="border p-2">{row.FirstName}</td>
                                    <td className="border p-2">{row.Phone}</td>
                                    <td className="border p-2">{row.Notes}</td>
                                    <td className="border p-2">{agents.find(a => a._id === row.agentId)?.name || "Unknown"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </section>
        </div>
    );
};

export default AdminDashboard;