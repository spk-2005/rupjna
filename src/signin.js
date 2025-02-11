import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './signin.css';
import logo from './logo-removebg-preview.png';
import ima from './r1.jpg';
import ima1 from './r2.jpg';
import ima3 from './r3.jpg';
import Airtable from 'airtable'; 
import '@fortawesome/fontawesome-free/css/all.min.css';
import Goal from './goal';

export default function Signin() {
    const navigate = useNavigate();
    const [showpr, setShowPr] = useState(false);
    const [userEmail, setUserEmail] = useState(''); 
    const [credits, setCredits] = useState(0);
    const [name, setUsername] = useState('');
    const [rating, setRating] = useState(''); 

    useEffect(() => {
        const storedEmail = sessionStorage.getItem('email');
        const storedName = sessionStorage.getItem('usname');
        if (storedEmail) {
            setUserEmail(storedEmail); 
        } 
        if (storedName) {
            setUsername(storedName); 
        }
    }, []);

    const handleRegi = () => {
        navigate(`/sign`);
    }

    const handleProfileMenuToggle = () => {
        setShowPr(!showpr); 
    }

    const closeProfileMenu = () => {
        setShowPr(false); 
    }
    const handleLogout = () => {
        sessionStorage.removeItem('email');
        sessionStorage.removeItem('usname'); 
        sessionStorage.removeItem('register'); 
        setUserEmail('');
        setUsername(''); 
        setShowPr(false); 
    };
    

    function CustomLink({ href, children }) {
        const path = window.location.pathname;
        return (
            <li className={path === href ? "active" : ""}>
                <Link to={href}>{children}</Link>
            </li>
        );
    }

    const images = [ima, ima1,ima3,logo];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 2000);

        return () => clearTimeout(timeoutId);
    }, [index]);

    const base = new Airtable({ apiKey: 'pataRZ3DHSFEkG4y5.990679aa58294bb7876ba2b2450d1c3b79ef7c49cf4754557f69d0e5e07e2061' }).base('appfQNmAs6vTN5iAn'); 

    const handleSuggestionSubmit = (e) => {
        e.preventDefault();
        
        const suggestionField = e.target['suggestions']; 
        const suggestion = suggestionField ? suggestionField.value : ''; 
        const date = new Date().toLocaleDateString();
    
        
        if (!name || !userEmail) {
            alert("Please sign in to submit a suggestion.");
            return;
        }
        
        if (!suggestion) {
            alert("Please fill out all fields before submitting your suggestion.");
            return;
        }
        
        base('suggestions').create([{
            "fields": {
                "name": name,
                "user": userEmail,
                "suggestion": suggestion,
            }
        }], (err) => {
            if (err) {
                console.error('Error submitting suggestion:', err);
                return;
            }
            alert('Suggestion submitted successfully!');
            e.target.reset(); 
        });
    };
    
    const handleRatingSubmit = (e) => {
        e.preventDefault();
    
        if (!name || !userEmail || !rating) {
            alert("Please fill out all fields before submitting your rating.");
            return;
        }
    
        // Check if a rating already exists for this user
        base('rating').select({
            filterByFormula: `AND({name} = '${name}', {user} = '${userEmail}')`
        }).firstPage((err, records) => {
            if (err) {
                console.error('Error checking existing rating:', err);
                return;
            }
    
            if (records && records.length > 0) {
                
                alert("You have already submitted a rating. You cannot submit again.");
            } else {
                
                base('rating').create([{
                    "fields": {
                        "name": name,
                        "user": userEmail,
                        "rating": rating 
                    }
                }], (err) => {
                    if (err) {
                        console.error('Error submitting rating:', err);
                        return;
                    }
                    alert('Rating submitted successfully!');
                    setRating(''); 
                });
            }
        });
    };
    
    const apiKey = 'pataRZ3DHSFEkG4y5.990679aa58294bb7876ba2b2450d1c3b79ef7c49cf4754557f69d0e5e07e2061';
    const apiurl = `https://api.airtable.com/v0/appfQNmAs6vTN5iAn/sign`;

  const [winners, setWinners] = useState([]);

  useEffect(() => {
    const fetchWinners = async () => {
      if (!userEmail) return; // Skip fetch if userEmail is not available
  
      try {
        const response = await fetch(apiurl, {
          headers: {
            Authorization: `Bearer ${apiKey}`,
          },
        });
        const data = await response.json();
  
        if (data.records && data.records.length > 0) {
          setWinners(data.records); 
  
          
          const loggedInUser = data.records.find(
            (record) => record.fields.email === userEmail
            
          );
  
          setCredits(loggedInUser?.fields.credit || 0); 
          
        } else {
          setCredits(0); 
        }
      } catch (error) {
        console.error('Error fetching winners:', error);
        setCredits(0); 
      }
    };
  
    fetchWinners();
  }, [userEmail]);
const [status, setStatus] = useState('');

useEffect(() => {
    const fetchStatus = async () => {
        if (!userEmail) return; 

        try {
            const response = await fetch('https://api.airtable.com/v0/appfQNmAs6vTN5iAn/register', {
                headers: {
                    Authorization: `Bearer ${apiKey}`
                }
            });
            const data = await response.json();

            if (data.records && data.records.length > 0) {
                const userRecord = data.records.find(record => record.fields.Email === userEmail);

                if (userRecord) {
                    setStatus(userRecord.fields.status || 'Not Available'); // Ensure status is set properly
                } else {
                    setStatus('Not Available');
                }
            } else {
                setStatus('Not Available');
            }
        } catch (error) {
            console.error('Error fetching status:', error);
            setStatus('Error');
        }
    };

    fetchStatus();
}, [userEmail]);

useEffect(() => {
    console.log("User Status:", status,userEmail); // Check the actual value
}, [status]);
  
    return (
        <>


            <div id='userprofile'>
                {userEmail ? (
                    <>
                        <div id='udet'>
                            <div id='udet1'>
                                <div id='signp'>
                        <ol id='udeatils' style={{listStyleType:'none'}}>
                            <li>Signed in as: {name}</li>
                           

                        </ol></div>
                        <button id='profile' onClick={handleProfileMenuToggle} style={{backgroundColor:'transparent'}}>&#128100;</button>
                        </div><div id='cal'>
                        {status.trim().toLowerCase() !== "done" && <Goal />}


                        </div></div>
                    </>
                ) : (
                    <><h1 class="animated-header">I am Your Personal Assistant</h1>

                    <ol id='cred' onClick={handleRegi}>
                        <li><button id='sig'>Sign In</button></li>
                        <li><button id='sig'>Sign Up</button></li>
                    </ol>
                    </>)}

                {showpr && userEmail && (
                    <>
                    <div id="profile-menu"><ol>
                            <CustomLink href='/profile'>Your Profile</CustomLink>
                            <CustomLink href='/dashboard'>Dashboard</CustomLink>
                            <CustomLink href='/settings'>Settings</CustomLink>
                            <h5 id='logout' onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</h5>
                        </ol>
                    </div>
                    </> )}
            </div>
            <section id='imm' style={{ textAlign: 'center', padding: '20px' }}>
                <div>
                    <img 
                        src={images[index]} 
                        alt="Description of the image" 
                        style={{height:'400px',width:"100%"}}
                           />
                </div>
                {userEmail ? (
                    <h1>Hi! {name}</h1>
                ) : (
                    <div id='home-hero'>
                        <h2>
                            Register Now For Your Future!&nbsp;
                            <span id='sign' onClick={handleRegi}>Sign Up</span>
                        </h2>
                    </div>
                )}
            </section>
            <section id="inno" class="inno-section">
  <div class="container">
    <h2 class="section-title">What Our Platform Offers</h2>
    <p class="section-description">
      Our platform bridges the gap between farmers and consumers, creating a direct and transparent connection. We focus on sustainability by recycling waste into organic pesticides, benefiting both the environment and the farming community. Farmers will have access to real-time pricing, ensuring they get fair rates for their produce, while consumers will be able to purchase fresh, organic products directly from trusted sources.
    </p>
    <div class="features-grid">
      <div class="feature">
        <h3>Direct Connection Between Farmers and Consumers</h3>
        <p>Our platform fosters a direct connection between farmers and consumers, eliminating intermediaries and ensuring that both parties benefit from fair pricing.</p>
      </div>
      <div class="feature">
        <h3>Real-Time Pricing</h3>
        <p>Farmers and consumers can access real-time prices, ensuring transparency in transactions and helping farmers get the best rates for their produce.</p>
      </div>
      <div class="feature">
        <h3>Sustainable Organic Pesticides</h3>
        <p>We are committed to sustainability by recycling agricultural waste into organic pesticides, promoting eco-friendly farming practices while reducing waste.</p>
      </div>
      <div class="feature">
        <h3>Fresh Organic Produce</h3>
        <p>Consumers can purchase fresh, organic produce directly from farmers, ensuring high-quality products while supporting local agriculture.</p>
      </div>
      <div class="feature">
        <h3>Empowering Farmers</h3>
        <p>Our platform provides farmers with the tools and resources they need to grow their businesses, increase income, and access new markets with ease.</p>
      </div>
      <div class="feature">
        <h3>Environmental Impact</h3>
        <p>By recycling waste into organic pesticides, we contribute to environmental conservation, reducing harmful chemicals and promoting natural farming solutions.</p>
      </div>
    </div>
  </div>
</section>

<div id='newsug'>
            <section id='suggestions' className="feedback-section">
                <div className="feedback-container">
                    <h2>We Value Your Suggestions</h2>
                    <p>Your feedback helps us improve and create a greener future. Please share your thoughts below:</p>
                    <form className="feedback-form" onSubmit={handleSuggestionSubmit}>
                        <label htmlFor="suggestion-textarea" className="feedback-label">Your Suggestions:</label>
                        <textarea id="suggestion-textarea" name="suggestions" required></textarea>
                        <button type="submit" className="feedback-submit" style={{backgroundColor:' rgb(0, 140, 255)',margin:'0'}}>Submit</button>
                    </form>
                </div>
            </section>
            <section id='rating' className="feedback-section">
                <div className="feedback-container">
                    <h2>Rate Us</h2>
                    <form className="feedback-form" onSubmit={handleRatingSubmit}>
                        <label htmlFor="rating-select" className="feedback-label">Your Rating:</label>
                        <select 
                            id="rating-select" 
                            value={rating} 
                            onChange={(e) => setRating(e.target.value)} 
                            required
                        >
                            <option value="" disabled>Select your rating</option>
                           <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Very Good</option>
                <option value="3">⭐⭐⭐ Good</option>
                <option value="2">⭐⭐ Needs Improvement</option>
                <option value="1">⭐ Poor</option>
                        </select>
                        <button type="submit" className="feedback-submit">Submit Rating</button>
                    </form>
                </div>
            </section>
            </div>
        </>
    );
}
