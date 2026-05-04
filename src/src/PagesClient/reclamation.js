import React from 'react'
import { useContext, useState, useEffect } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as regularHeart, faStar as faStarR } from '@fortawesome/free-regular-svg-icons'
import { faStar, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { useParams } from 'react-router-dom';
import axios from 'axios'
import { AuthContext } from '../helpers/AuthContext';
import Footer from './comp/footer';
import { useNavigate } from 'react-router';



export default function Reclamation() {



    const { authState = {} } = useContext(AuthContext);
    //Reclamer
    const [complaint, setComplaint] = useState('');

    const handleComplaintChange = (event) => {
        setComplaint(event.target.value);
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        const message = {
            id_emetteur: {
                id: authState.id,
            },
            cause: complaint,
        };
        try {
            await axios.post("http://localhost:8080/reclamer", message);
            alert(' réclamer soumis ');
            loadMessages();

            setComplaint('')

        } catch (error) {
            alert('Error submitting complaint:', error);
        }


    };
    //monMessages
    const [monMessages, setMonMessages] = useState([])
    useEffect(() => {
        loadMessages();
    }, [authState.id])
    const loadMessages = async () => {
        const result = await axios.get(`http://localhost:8080/myReclamation/${authState.id}/${authState.id}`);
        setMonMessages(result.data);
    };
    console.log(monMessages)

    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    
    // User has to be logged in to access this page
    useEffect(() => {
        console.log("authState status is " + authState.status);
        console.log("authState id is " + authState.id);
    
        if (authState.status === 'undefined') {
            setIsLoading(true);
        } else {
            setIsLoading(false);
        }
    
        if (authState.status === false) {
            navigate("/login");
        }
    
    }, [authState, navigate]);


    return (
        <>
            <Header />
            <div className='reclamation-box'>
                <div className='header-reclamation'>
                    boit de réclamation
                </div>
                <div className='monReclamation'>
                    {monMessages.sort((a, b) => new Date(a.date_envoi) - new Date(b.date_envoi)).map((monMessage, index) => (
                        <div
                            className='uneReclamation'
                            style={{
                                alignSelf: "flex-end",
                                backgroundColor: monMessage.id_emetteur.id === authState.id ? 'rgb(150 179 240)' : 'rgb(212 219 234)',
                            }}
                            key={index}
                        >
                            <p>{monMessage.cause}</p>
                            <span className='date_envoi'>{monMessage.date_envoi}</span>
                        </div>
                    ))}

                </div>
                <div className="complaints-page">
                    <form className="complaint-form" onSubmit={handleSubmit}>
                        <input
                            className="complaint-textarea"
                            placeholder="Écrivez votre reclamation ici..."
                            value={complaint}
                            onChange={handleComplaintChange}
                        />
                        <button type="submit" className="submit-button">Envoyer</button>
                    </form>
                </div>
            </div>



            <Footer />
        </>
    )
}
