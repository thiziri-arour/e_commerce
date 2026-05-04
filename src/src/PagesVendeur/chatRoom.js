import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faMicrophone, faVideo, faFileImage } from '@fortawesome/free-solid-svg-icons';
import Footer from './../PagesClient/comp/footer';
import HeaderVendeur from './comp/header';
import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import { useNavigate } from 'react-router-dom';

const ChatRoom = () => {
  const [selectedUsername, setSelectedUsername] = useState(null);
  const [userNames, setUserNames] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const { authState } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserNames = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/magasin/${authState.id}/clients`);
        setUserNames(response.data);
      } catch (error) {
        console.error('Error fetching user names:', error);
      }
    };
    fetchUserNames();
  }, [authState.id]);

  const fetchUserIdFromUsername = async (username) => {
    try {
      const response = await axios.get(`http://localhost:8080/getUserIdFromUsername/${username}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user ID:', error);
    }
  };

  const handleUserSelect = async (username) => {
    setSelectedUsername(username);
    const userId = await fetchUserIdFromUsername(username);
    try {
      const response = await axios.get(`http://localhost:8080/magasin/${authState.id}/messages/${userId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleMessageChange = (e) => {
    setNewMessage(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') {
      return;
    }

    const userId = await fetchUserIdFromUsername(selectedUsername);
    const message = {
      cause: newMessage,
    };

    try {
      const response = await axios.post(`http://localhost:8080/sendMessageFromMagasinToUser/${authState.id}/${userId}`, message);
      setMessages((prevMessages) => [...prevMessages, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };







  
  return (
    <div>
      <HeaderVendeur />
      <div className="custom-chat-container" style={{ marginTop: '200px' }}>
        <div className="custom-sidebar">
          <ul>
            {userNames.map((userName) => (
              <li key={userName} onClick={() => handleUserSelect(userName)}>
                {userName}
              </li>
            ))}
          </ul>
        </div>

        <div className="custom-main-content">
          <h2>Chat</h2>
          <div className="custom-messages-container">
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
                  display: 'block',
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
                placeholder="Écrivez votre message ici..."
                value={newMessage}
                onChange={handleMessageChange}
              />

              
              <div className="custom-button-container">
                <button type="submit" className="custom-submit-button">
                  <FontAwesomeIcon icon={faPaperPlane} />
                </button>
                <label htmlFor="photo-upload" className="custom-photo-button">
                  <FontAwesomeIcon icon={faFileImage} />
                </label>
                <input type="file" id="photo-upload" style={{ display: 'none' }} />
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ChatRoom;