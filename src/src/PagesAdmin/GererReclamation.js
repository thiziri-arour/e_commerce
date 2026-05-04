import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from '../PagesClient/comp/footer';
import HeaderAdmin from './comp/headerAdmin';

export default function GererReclamation() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/complaints');
        setComplaints(response.data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div className="lds-ring">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'red' }}>
        Error: {error.message}
      </div>
    );
  }

  return (
    <>
      <HeaderAdmin />
      <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>Gerer Reclamation</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {complaints.map((complaint) => (
            <li
              key={complaint.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '20px',
                marginBottom: '20px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <div style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '10px', color: '#333' }}>
                Name: {complaint.name} {complaint.familyName}
              </div>
              <div style={{ marginBottom: '5px', color: '#333' }}>
                <strong>Email:</strong> {complaint.email}
              </div>
              <div style={{ color: '#333' }}>
                <strong>Message:</strong> {complaint.message}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Footer />
    </>
  );
}