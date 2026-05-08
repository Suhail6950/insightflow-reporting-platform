import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

function AnalyticsChart() {

  const data = [
    {
      month: 'Jan',
      reports: 4,
    },
    {
      month: 'Feb',
      reports: 7,
    },
    {
      month: 'Mar',
      reports: 10,
    },
    {
      month: 'Apr',
      reports: 6,
    },
    {
      month: 'May',
      reports: 12,
    },
  ];

  return (

    <div className="bg-white p-6 rounded-xl shadow-lg mt-10">

      <h2 className="text-2xl font-bold mb-6">
        Reports Analytics
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={data}>

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="reports"
            fill="#2563eb"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );
}

export default AnalyticsChart;