import { Link, useNavigate } from 'react-router-dom';

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem('token');

    navigate('/');

  };

  return (
    <div className="bg-blue-600 text-white p-5 flex justify-between items-center shadow-lg">

      <h1 className="text-2xl font-bold">
        InsightFlow
      </h1>

      <div className="flex gap-6 items-center">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/reports">
          Reports
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;