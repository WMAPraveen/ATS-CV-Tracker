import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis } from 'recharts';
import axios from 'axios';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/applications').then(res => setApplications(res.data));
  }, []);

  const data = applications.map(app => ({ date: app.appliedDate, status: app.status }));

  return (
    <div>
      <h2>Application Timeline</h2>
      <LineChart width={600} height={300} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Line type="monotone" dataKey="status" stroke="#8884d8" />
      </LineChart>
      <ul>
        {applications.map(app => <li key={app.id}>{app.jobTitle} - {app.status}</li>)}
      </ul>
    </div>
  );
};
export default Dashboard;