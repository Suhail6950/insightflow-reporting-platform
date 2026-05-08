import { useEffect, useState } from 'react';

import API from '../services/api';

import Navbar from '../components/Navbar';

function Reports() {

  const [reports, setReports] = useState([]);

  const [form, setForm] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {

    try {

      const res = await API.get('/reports');

      setReports(res.data);

    } catch (err) {
      console.log(err);
    }

  };

  const createReport = async () => {

    try {

      await API.post('/reports', {
        title: form.title,
        description: form.description,
        created_by: 1,
      });

      fetchReports();

      setForm({
        title: '',
        description: '',
      });

    } catch (err) {
      console.log(err);
    }

  };

  const deleteReport = async (id) => {

    try {

      await API.delete(`/reports/${id}`);

      fetchReports();

    } catch (err) {
      console.log(err);
    }

  };

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="p-10">

        <h1 className="text-4xl font-bold mb-8">
          Reports Management
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-lg mb-10">

          <input
            type="text"
            placeholder="Report Title"
            value={form.title}
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />

          <textarea
            placeholder="Description"
            value={form.description}
            className="w-full border p-3 mb-4 rounded-lg"
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <button
            onClick={createReport}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Create Report
          </button>

        </div>

        <div className="grid grid-cols-3 gap-6">

          {reports.map((report) => (

            <div
              key={report.id}
              className="bg-white p-6 rounded-xl shadow-lg"
            >

              <h2 className="text-2xl font-bold">
                {report.title}
              </h2>

              <p className="mt-4 text-gray-600">
                {report.description}
              </p>

              <button
                onClick={() =>
                  deleteReport(report.id)
                }
                className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Reports;