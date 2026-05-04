import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faMicrophone, faVideo, faFileImage, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const Messagerie = () => {
  const { authState } = useContext(AuthContext);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const { magasinId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/messages/${magasinId}/${authState.id}`);
        setMessages(prevMessages => [...prevMessages, ...response.data]);
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [authState.id, magasinId]);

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
      const response = await axios.post(`http://localhost:8080/sendMessage/${magasinId}/${authState.id}`, newMessage);
      setMessage('');
      const updatedMessagesResponse = await axios.get(`http://localhost:8080/messages/${magasinId}/${authState.id}`);
      setMessages(updatedMessagesResponse.data);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="chat-container">
      <div className="header">
      <div className="back-button-container">
  <button className="back-button" onClick={() => navigate(`/Magasin/${magasinId}`)}>
    <FontAwesomeIcon icon={faArrowLeft} />
  </button>
</div>
        <h2>Messagerie</h2>
      </div>
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="message"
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
      <div className="complaints-page">
        <form className="complaint-form" onSubmit={handleSubmit}>
          <input
            className="complaint-textarea"
            placeholder="Écrivez votre réclamation ici..."
            value={message}
            onChange={handleMessageChange}
          />
          <div className="button-container">
            <button type="submit" className="submit-button">
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
            <label htmlFor="photo-upload" className="photo-button">
              <FontAwesomeIcon icon={faFileImage} />
            </label>
            <input type="file" id="photo-upload" style={{ display: "none" }} />
            <button className="audio-button">
              <FontAwesomeIcon icon={faMicrophone} />
            </button>
            <button className="video-button">
              <FontAwesomeIcon icon={faVideo} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Messagerie;