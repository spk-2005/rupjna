import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import './register.css';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    aadhar: "",
    email: "",
    dob: "",
    gender: "",
    state: "",
    city: "",
    region: "",
    pincode: "",
  });

  const [isRegistered, setIsRegistered] = useState(false);

  const AIRTABLE_API_KEY = "pataRZ3DHSFEkG4y5.990679aa58294bb7876ba2b2450d1c3b79ef7c49cf4754557f69d0e5e07e2061";
  const BASE_ID = "appfQNmAs6vTN5iAn";
  const TABLE_NAME = "register";
  const url = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Check if user is already registered
  const checkRegistration = async () => {
    try {
      const response = await fetch(`${url}?filterByFormula=AND({Mobile}="${formData.mobile}", {status}="done")`, {
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_KEY}`,
        },
      });

      const data = await response.json();
      if (data.records.length > 0) {
        setIsRegistered(true);
      } else {
        setIsRegistered(false);
      }
    } catch (error) {
      console.error("Error checking registration:", error);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if user is already registered with status "done"
    await checkRegistration();

    if (isRegistered) {
      alert("User already registered.");
      return;
    }

    // Proceed with registration
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${AIRTABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: {
            Mobile: formData.mobile,
            Adhar: formData.aadhar,
            DOB: formData.dob,
            Gender: formData.gender,
            State: formData.state,
            City: formData.city,
            Region: formData.region,
            Pincode: formData.pincode,
            status: "done",
          },
        }),
      });

      if (response.ok) {
        localStorage.setItem("registered", "true");
        alert("Registration successful!");
        navigate("/");
      } else {
        alert("Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Something went wrong. Try again.");
    }
  };
  const storedEmail = sessionStorage.getItem('email');
  const storedName = sessionStorage.getItem('usname');

  return (
    <section id="register-section">
      <div>
        <form onSubmit={handleSubmit}>
         <input type="tel" name="mobile" placeholder="Enter Mobile Number" onChange={handleChange} required />
          <input type="number" name="aadhar" placeholder="Enter Aadhar Number" onChange={handleChange} required />
          <label>
            Enter Date Of Birth:
            <input type="date" name="dob" onChange={handleChange} required  />
          </label>
          <label>
            Gender:
            <input type="radio" name="gender" value="Male" onChange={handleChange} required /> Male
            <input type="radio" name="gender" value="Female" onChange={handleChange} required /> Female
          </label>
          <input type="text" name="state" placeholder="Enter State" onChange={handleChange} required />
          <input type="text" name="city" placeholder="Enter Your City" onChange={handleChange} required />
          <input type="text" name="region" placeholder="Enter Region" onChange={handleChange} required />
          <input type="number" name="pincode" placeholder="Enter Pincode" onChange={handleChange} required />
          
          {isRegistered && <p style={{ color: "red" }}>User already registered.</p>}
          
          <button type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
}
