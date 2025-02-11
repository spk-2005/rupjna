import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import './marketplace.css';

export default function Marketplace() {
  const [status, setStatus] = useState(null); // State to store the status
  const navigate = useNavigate(); // Use useNavigate hook

  const storedEmail = sessionStorage.getItem('email');
  const storedName = sessionStorage.getItem('usname');
  const apiKey = 'pataRZ3DHSFEkG4y5.990679aa58294bb7876ba2b2450d1c3b79ef7c49cf4754557f69d0e5e07e2061';
  const apiurl = `https://api.airtable.com/v0/appfQNmAs6vTN5iAn/sign`;

  useEffect(() => {
    if (!storedName|| !storedEmail) return; // Prevent fetch if not signed in

    const fetchStatus = async () => {
      try {
        const response = await fetch('https://api.airtable.com/v0/appfQNmAs6vTN5iAn/register', {
          headers: {
            Authorization: `Bearer ${apiKey}`
          }
        });
        const data = await response.json();

        if (data.records && data.records.length > 0) {
          const userRecord = data.records.find(record => record.fields.Email === storedEmail);

          if (userRecord) {
            setStatus(userRecord.fields.status?.trim().toLowerCase() || 'not available');
          } else {
            setStatus('not available');
          }
        } else {
          setStatus('not available');
        }
      } catch (error) {
        console.error('Error fetching status:', error);
        setStatus('error');
      }
    };

    fetchStatus();
  }, [storedEmail]);

  useEffect(() => {
    console.log("User Status:", status);
    console.log("User Email:", storedEmail);
  }, [status]);

  // If user is not signed in, prompt them to sign up or sign in
  if (!storedName || !storedEmail) {
    return (
      <div style={{ color: 'red', fontSize: '18px', fontWeight: 'bold', textAlign: 'center', marginTop: '20px' }}>
        Please <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('/sign')}>Sign Up</span> or 
        <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('/sign')}> Sign In</span> first.
      </div>
    );
  }

  if (status === null) {
    return <div>Loading...</div>; // Show loading while fetching status
  }

  return (
    <>
      {status === 'done' ? (
        <section id="marketplace-section">
          <div className="marketplace-content">
            <h1>Welcome to Organic Marketplace</h1>
            <p>
              Explore and buy the best organic products directly from trusted
              sellers or list your own organic items for sale!
            </p>
            <div className="action-buttons">
              <span className="buy" onClick={() => navigate('/buy')}>
                Want To Buy
              </span>
              <span className="sell" onClick={() => navigate('/sell')}>
                Want To Sell
              </span>
            </div>
          </div>
        </section>
      ) : (
        <div style={{ color: 'red', fontSize: '18px', fontWeight: 'bold', textAlign: 'center' }}>
          Please Register   <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('/register')}>Now</span>

        </div>
      )}
    </>
  );
}
