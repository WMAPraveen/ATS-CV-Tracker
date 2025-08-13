import { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button } from 'react-bootstrap';

const Applications = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/applications').then(res => setApps(res.data));
  }, []);

  const updateStatus = async (id, newStatus) => {
    await axios.put(`http://localhost:8080/api/applications/${id}`, { status: newStatus });
    // Refresh list
    setApps(apps.map(app => app.id === id ? { ...app, status: newStatus } : app));
  };

  return (
    <div className="mt-5">
      <h2>Job Applications</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Company</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {apps.map(app => (
            <tr key={app.id}>
              <td>{app.jobTitle}</td>
              <td>{app.company}</td>
              <td>{app.status}</td>
              <td>
                <Button variant="info" onClick={() => updateStatus(app.id, 'interviewed')}>Set Interviewed</Button>
                <Button variant="danger" onClick={() => updateStatus(app.id, 'rejected')}>Set Rejected</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      {/* Add form to create new application */}
    </div>
  );
};

export default Applications;