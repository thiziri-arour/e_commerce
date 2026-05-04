import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import HeaderAdmin from './comp/headerAdmin';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { AuthContext } from '../helpers/AuthContext';
import { Link } from 'react-router-dom';
export default function Challenges() {
  const { authState } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editForm, setEditForm] = useState(false);
  const [message, setMessage] = useState("");
  const [challenge, setChallenge] = useState({ name: '', description: '' });
  const { name, description } = challenge;
  const [challenges, setChallenges] = useState([]);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  let navigate = useNavigate();

  useEffect(() => {
    const elements = document.querySelectorAll(".element");
    elements[3].classList.add("active");
  }, []);

  useEffect(() => {
    if (authState.status === undefined) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
    if (authState.status === false) {
      navigate("/login");
    }
  }, [authState, navigate]);














  
  const handleAjouterClick = () => {
    setShowForm(true);
    setChallenge({ name: '', description: '' }); // Reset the challenge state
  };

  const handleCloseClick = () => {
    setShowForm(false);
  };

  const handleCloseModifier = () => {
    setEditForm(false);
  };







  const [showChallengeForm, setShowChallengeForm] = useState(false);
  const [challengeDetails, setChallengeDetails] = useState({
    selectedChallenge: null,
    description: '',
  });


  const handleChallengeSubmit = async (e) => {
    e.preventDefault();
  
    try {
      // Send a POST request to start the challenge
      await axios.post('http://localhost:8080/startChallenge', {
        id_cat: challengeDetails.selectedChallenge.id_cat,
        description: challengeDetails.description,
      });
  
      // Reset the form
      setChallengeDetails({
        selectedChallenge: null,
        description: '',
      });
      setShowChallengeForm(false);
  
      // Display a success message or perform any other necessary actions
      console.log('Challenge started successfully!');
    } catch (error) {
      console.error('Error starting challenge:', error);
      // Display an error message or handle the error as needed
    }
  };


























  const onInputChange = (e) => {
    setChallenge({ ...challenge, [e.target.name]: e.target.value });
  };

  const submitChallenge = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/challengeAdd", {
        nom: challenge.name,
        description: challenge.description
      });
      setShowForm(false);
      setMessage("Challenge added successfully!");
      setTimeout(() => {
        navigate('/gamification');
      }, 1000);
    } catch (error) {
      console.error('Error adding challenge:', error);
      setMessage("Failed to add challenge. Please try again.");
    }
    setTimeout(() => {
      setMessage("");
      loadChallenges();
    }, 1000);
  };
  
  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    const result = await axios.get("http://localhost:8080/challenges");
    setChallenges(result.data);
  };

  const handleModifierClick = (challenge) => {
    setSelectedChallenge(challenge);
    setEditForm(true);
  };

  const handleModifierSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:8080/challenges/${selectedChallenge.id_cat}`, {
        nom: selectedChallenge.nom,
        description: selectedChallenge.description
      });
      setEditForm(false);
      setSelectedChallenge(null);
      setMessage("Challenge updated successfully!");
    } catch (error) {
      setMessage("Failed to update challenge.");
    }
    setTimeout(() => {
      setMessage("");
      loadChallenges();
    }, 1000);
  };

  const deleteChallenge = async (id_cat) => {
    const confirmed = window.confirm('Are you sure you want to delete this challenge?');
    if (confirmed) {
      await axios.delete(`http://localhost:8080/challenges/${id_cat}`);
      loadChallenges();
    }
  };




















  const resetAllUsersCredit = async () => {
    try {
      await axios.put('http://localhost:8080/resetAllUsersCredit');
      console.log('All users credit reset to 0 successfully!');
    } catch (error) {
      console.error('Error resetting all users credit:', error);
    }
  };





  const [showChallengeModal, setShowChallengeModal] = useState(false);

  const handleOpenChallengeModal = () => {
    setShowChallengeModal(true);
  };

  const handleCloseChallengeModal = () => {
    setShowChallengeModal(false);
  };























  return (
    <>
      <HeaderAdmin />
      <div className='boxChallenges'>
        <div className='boxChallengeRight'>
        <h1 style={{ marginTop: "50px" }}><center>Challenges</center></h1>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div id='ajouter' style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <FontAwesomeIcon icon={faCirclePlus} className='icon-plus' onClick={handleAjouterClick} />
              <button
                style={{
                  marginBottom: "5px",
                  backgroundColor: 'black',
                  border: 'none',
                  color: 'white',
                  padding: '10px 20px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'inline-block',
                  fontSize: '16px',
                  marginLeft: '5px',
                  borderRadius: '5px'
                  
                }}
                onClick={handleAjouterClick}
              >
                Add Challenge
              </button>
            </div>
            <Link
              to="/startachallenge"
              style={{
                backgroundColor: 'black',
                border: 'none',
                color: 'white',
                padding: '10px 20px',
                textAlign: 'center',
                textDecoration: 'none',
                display: 'inline-block',
                fontSize: '16px',
                borderRadius: '5px',
                marginBottom: "5px"
              }}
            >
              Start a Challenge
            </Link>
          </div>

{/* 
<Link to="/startachallenge" style={{ float: 'right', backgroundColor: '#4CAF50', border: 'none', color: 'white', padding: '10px 20px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', borderRadius: '5px' ,marginBottom:"5px"}}>
  Start a Challenge
  </Link>
 */}

        




          {showForm && (
            <form className='formBox' onSubmit={submitChallenge}>
              <button type='button' id='close' onClick={handleCloseClick}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
              <div className='formContainer'>
                <label htmlFor='name'>Challenge Name:</label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={challenge.name}
                  onChange={onInputChange}
                  required
                />
              </div>
              <div className='formContainer'>
                <label htmlFor='description'>Description:</label>
                <input
                  type='text'
                  id='description'
                  name='description'
                  value={challenge.description}
                  onChange={onInputChange}
                  required
                />
              </div>
              <button type='submit' id='ajouterbtn'>Add Challenge</button>
            </form>
          )}




{showChallengeForm && (
  <form onSubmit={handleChallengeSubmit}>
    <div>
      <label htmlFor="challenge">Select a Challenge:</label>
      <select
        id="challenge"
        value={challengeDetails.selectedChallenge?.id_cat || ''}
        onChange={(e) => setChallengeDetails({ ...challengeDetails, selectedChallenge: challenges.find((challenge) => challenge.id_cat === parseInt(e.target.value)) })}
      >
        <option value="">Select a challenge</option>
        {challenges.map((challenge) => (
          <option key={challenge.id_cat} value={challenge.id_cat}>{challenge.nom}</option>
        ))}
      </select>
    </div>
    <div>
      
      <textarea id="description" value={challengeDetails.description} onChange={(e) => setChallengeDetails({ ...challengeDetails, description: e.target.value })} />
    </div>
    <button type="button" onClick={resetAllUsersCredit}>Reset Credit</button>
    <button type="submit">Start </button>
  </form>
)}





















          {editForm && (
            <form className='formBox' onSubmit={handleModifierSubmit}>
              <button type='button' id='close' onClick={handleCloseModifier}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
              <div className='formContainer'>
                <label htmlFor='name'>Challenge Name:</label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={selectedChallenge.nom}
                  onChange={(e) =>
                    setSelectedChallenge({
                      ...selectedChallenge,
                      nom: e.target.value,
                    })
                  }
                />
              </div>
              <div className='formContainer'>
                <label htmlFor='description'>Description:</label>
                <input
                  type='text'
                  id='description'
                  name='description'
                  value={selectedChallenge.description}
                  onChange={(e) =>
                    setSelectedChallenge({
                      ...selectedChallenge,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              
              <button type='submit' id='ajouterbtn'>Update</button>
            </form>
          )}
          {message && <center>{message}</center>}
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Challenge</th>
                <th>Description</th>
                <th colSpan="2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {challenges.map((challenge, index) => (
                <tr key={index}>
                  <td>{challenge.id_cat}</td>
                  <td>{challenge.nom}</td>
                  <td>{challenge.description}</td>
                  <td>
                    <button onClick={() => handleModifierClick(challenge)}>Update</button>
                  </td>
                  <td style={{ padding: "1rem", display: "Block" }}>
                      <button onClick={() => deleteChallenge(challenge.id_cat)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}