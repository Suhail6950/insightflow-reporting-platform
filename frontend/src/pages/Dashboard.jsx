import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';

import AnalyticsChart from '../components/AnalyticsChart';

function Dashboard() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="p-10">

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow-lg">

            <h2 className="text-xl font-bold">
              Total Reports
            </h2>

            <p className="text-4xl mt-4 text-blue-600">
              24
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">

            <h2 className="text-xl font-bold">
              Active Users
            </h2>

            <p className="text-4xl mt-4 text-green-600">
              12
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">

            <h2 className="text-xl font-bold">
              Growth Rate
            </h2>

            <p className="text-4xl mt-4 text-purple-600">
              18%
            </p>

          </div>

        </div>

        <div className="mt-10">

          <Link
            to="/reports"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Manage Reports
          </Link>

        </div>

        <div className="mt-10">

          <AnalyticsChart />

        </div>

      </div>

    </div>

  );
}

export default Dashboard;