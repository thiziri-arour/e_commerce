import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faMicrophone, faVideo, faFileImage } from '@fortawesome/free-solid-svg-icons';
import Header from './comp/header';
import Footer from './comp/footer';
import { useNavigate } from 'react-router-dom';
const Chat = () => {
  const { authState } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [selectedMagasin, setSelectedMagasin] = useState(null);
  const [magasinNames, setMagasinNames] = useState([]); // New state for magasin names
  const { magasinId } = useParams();
  const navigate = useNavigate();
  const [magasins, setMagasins] = useState([]);


//get messages between 2 people
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/messages/${magasinId}/${authState.id}`);
        setMessages(response.data);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };
  
    if (magasinId) {
      fetchMessages();
    }
  }, [authState.id, magasinId]);







  
  // New effect to fetch magasin names




  //get the list of people who texted you
  useEffect(() => {
    const fetchMagasinNames = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/magasins/user/${authState.id}/messages`);
        setMagasins(response.data);
      } catch (error) {
        console.error('Error fetching magasin names:', error);
      }
    };
  
    fetchMagasinNames();
  }, [authState.id]);





  const handleMagasinSelect = async (magasinId) => {
    setSelectedMagasin(magasinId);
    navigate(`/chat/${magasinId}`);
  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (message.trim() === '') {
      return;
    }

    const newMessage = {
      cause: message,
    };

    try {
      const response = await axios.post(`http://localhost:8080/sendMessage/${selectedMagasin}/${authState.id}`, newMessage);
      setMessage('');

      // After sending message, refetch messages for the selected magasin
      const updatedMessagesResponse = await axios.get(`http://localhost:8080/messages/${selectedMagasin}/${authState.id}`);
      setMessages(updatedMessagesResponse.data);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div>
      <Header />
      <div className="custom-chat-container">
        <div className="custom-sidebar">
                  <ul>
            {magasins.map((magasin) => (
              <li key={magasin.id} onClick={() => handleMagasinSelect(magasin.id)}>
                {magasin.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="custom-main-content">
          <h2>ChatBox</h2>
          <div className="custom-messages-container" style={{ height: '400px' }}>
            {messages.map((msg, index) => (
              <div
                key={index}
                className="custom-message"
                style={{
                  alignSelf: msg.id_emetteur.id === authState.id ? 'flex-start' : 'flex-end',
                  backgroundColor: msg.type === 'client-artisan' ? '#f58b96' : '#83c4f3',
                  borderRadius: msg.id_emetteur.id === authState.id ? '8px 8px 8px 0' : '8px 8px 0 8px',
                  marginBottom: '10px',
                  padding: '8px',
                  display: 'block', // Change display to block
                }}
              >
                <p>{msg.cause}</p>
                <span>{msg.date_envoi}</span>
              </div>
            ))}
          </div>
          <div className="custom-complaints-page">
            <form className="custom-complaint-form" onSubmit={handleSubmit}>
              <input
                className="custom-complaint-textarea"
                placeholder="Écrivez votre réclamation ici..."
                value={message}
                onChange={handleMessageChange}
              />
              <div className="custom-button-container">
                <button type="submit" className="custom-submit-button">
                  <FontAwesomeIcon icon={faPaperPlane} />
                </button>
                <label htmlFor="photo-upload" className="custom-photo-button">
                  <FontAwesomeIcon icon={faFileImage} />
                </label>
                <input type="file" id="photo-upload" style={{ display: "none" }} />
                
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Chat;