import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import HeaderAdmin from './comp/headerAdmin';
import { AuthContext } from '../helpers/AuthContext';

const StartChallenge = () => {
  const { authState } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
  const [challenges, setChallenges] = useState([]);
  const [challengeDetails, setChallengeDetails] = useState({
    selectedChallenge: null,
    description: '',
  });
  let navigate = useNavigate();

  useEffect(() => {
    if (authState.status === undefined) {
      setIsLoading(true);
    } else {
      setIsLoading(false);
    }
    if (authState.status === false) {
      navigate("/login");
    }
    loadChallenges();
  }, [authState, navigate]);

  const loadChallenges = async () => {
    const result = await axios.get("http://localhost:8080/challenges");
    setChallenges(result.data);
  };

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

      // Display a success message or perform any other necessary actions
      console.log('Challenge started successfully!');
    } catch (error) {
      console.error('Error starting challenge:', error);
      // Display an error message or handle the error as needed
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

  return (
    <>
      <HeaderAdmin />
      <style>
        {`
          .container {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f2f2f2;
          }

          .boxChallengeRight {
            width: 400px;
            padding: 20px;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
          }

          .form-group {
            margin-bottom: 20px;
          }

          label {
            font-weight: bold;
          }

          select, button {
            width: 100%;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #ccc;
            background-color: #f9f9f9;
            font-size: 16px;
          }

          button {
            cursor: pointer;
            background-color: #4CAF50;
            color: white;
            font-weight: bold;
            transition: background-color 0.3s;
          }

          button:hover {
            background-color: #45a049;
          }
        `}
      </style>
      <div className="container">
        <div className="boxChallengeRight">
          <h1>Start a Challenge</h1>
          <form onSubmit={handleChallengeSubmit}>
            <div className="form-group">
              <label htmlFor="challenge">Select a Challenge:</label>
              <select
                id="challenge"
                value={challengeDetails.selectedChallenge?.id_cat || ''}
                onChange={(e) =>
                  setChallengeDetails({
                    ...challengeDetails,
                    selectedChallenge: challenges.find(
                      (challenge) => challenge.id_cat === parseInt(e.target.value)
                    ),
                  })
                }
              >
                <option value="">Select a challenge</option>
                {challenges.map((challenge) => (
                  <option key={challenge.id_cat} value={challenge.id_cat}>
                    {challenge.nom}
                  </option>
                ))}
              </select>
            </div>
           
            <button type="button" onClick={resetAllUsersCredit} style={{ marginBottom: '10px' ,marginTop:"50px",backgroundColor:"red"}}>
  Reset Credit
</button>

            <button type="submit">Start</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default StartChallenge;
