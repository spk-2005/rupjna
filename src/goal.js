import React, { useState } from "react";
import "./goal.css";
import { useNavigate } from "react-router-dom";

export default function Goal() {
  const [toggleget, settoggleget] = useState(false);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    settoggleget(!toggleget);
  };

  return (
    <section id="get-section">
      {!toggleget ? (
        <>
          <h1>Empowering Farmers & Connecting Buyers</h1>
          <p>
            We aim to bridge the gap between farmers and buyers, ensuring fair trade and direct access to quality produce. 
            By connecting them, we create a sustainable and profitable agricultural ecosystem.
          </p>
          <button onClick={handleGetStarted}>Get Started</button>
        </>
      ) : (
        <>
          <h2>Choose Your Role</h2>
          <button onClick={() => navigate(`/register`)}>I am a Farmer</button>
          <button onClick={() => navigate(`/register`)}>I am a Buyer</button>
        </>
      )}
    </section>
  );
}
