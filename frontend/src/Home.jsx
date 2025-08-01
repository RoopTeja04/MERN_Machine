import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-10 rounded shadow-lg text-center">
                <h1 className="text-3xl font-bold mb-6">Welcome</h1>
                <p className="mb-6 text-gray-600">Please select a role to continue</p>
                <div className="flex flex-col gap-4">
                    <button
                        onClick={() => navigate("/admin-login")}
                        className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
                    >
                        Admin Login
                    </button>
                    <button
                        onClick={() => navigate("/agent-login")}
                        className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
                    >
                        Agent Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
