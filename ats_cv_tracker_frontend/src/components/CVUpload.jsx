import { useState } from 'react';
import axios from 'axios';

const CVUpload = () => {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await axios.post('http://localhost:8080/api/cvs/upload', formData);
    // Handle response: store CV ID, etc.
  };

  const handleScore = async () => {
    const res = await axios.post('http://localhost:8080/api/cvs/score', { cvId: 'someId', jobDescription: jobDesc });
    alert(`ATS Score: ${res.data.score}`);
  };

  return (
    <div>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload CV</button>
      <textarea placeholder="Job Description" onChange={(e) => setJobDesc(e.target.value)} />
      <button onClick={handleScore}>Get ATS Score</button>
    </div>
  );
};
export default CVUpload;