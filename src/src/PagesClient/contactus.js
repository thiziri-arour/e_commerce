import React, { useState, useEffect } from 'react';
import Header from './comp/header';
import Footer from './comp/footer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faCircleArrowRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../cssfiles/font-family.css';
import '../cssfiles/styleClient.css';
import '../cssfiles/Responsive.css';

// Importing images
import alicePhoto from '../img/alice.png';
import bobPhoto from '../img/bob.png';
import carolPhoto from '../img/carol.png';
import artisan1 from '../img/artisan1.jpg';
import artisan2 from '../img/artisan2.jpg';

export default function Contactus() {
    const [teamMembers, setTeamMembers] = useState([]);

    useEffect(() => {
        // Using local image imports for team members
        const mockTeamMembers = [
            { id: 1, name: 'thiziri arour', role: 'CEO and Founder & Dev', description: 'Leader of the team.', photo: alicePhoto },
            { id: 2, name: 'MERRAD Abdelmaoula', role: 'Founder & Dev', description: 'Chief technology officer.', photo: bobPhoto },
            { id: 3, name: 'Abdelouakil Riah', role: 'Product Designer', description: 'Chief operating officer.', photo: carolPhoto }
        ];
        setTeamMembers(mockTeamMembers);
    }, []);

    const containerStyle = {
        width: '100%',
        fontFamily: 'Arial, sans-serif',
    };

    const sectionStyle = {
        padding: '50px 20px',
        backgroundColor: '#f9f9f9',
    };

    const containerMaxWidth = {
        maxWidth: '1200px',
        margin: '0 auto',
    };

    const flexContainer = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '20px',
    };

    const reverseFlex = {
        flexDirection: 'row-reverse',
    };

    const textContent = {
        flex: 1,
        padding: '20px',
    };

    const imageSizeControl = {
        flex: 1,
        maxWidth: '400px',
        width: '100%',
        height: 'auto',
        borderRadius: '10px',
    };

    const h1h2Style = {
        color: '#333',
    };

    const paragraphStyle = {
        color: '#666',
        fontSize: '1.1em',
        lineHeight: '1.6',
    };

    const teamMembersStyle = {
        display: 'flex',
        justifyContent: 'space-around',
        flexWrap: 'wrap',
        gap: '20px',
    };

    const teamMemberStyle = {
        background: '#fff',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '30%',
        minWidth: '280px',
        textAlign: 'center',
    };

    const teamMemberImgStyle = {
        borderRadius: '50%',
        width: '150px',
        height: '150px',
        objectFit: 'cover',
    };

    const teamMemberH3Style = {
        margin: '10px 0',
        fontSize: '1.5em',
        color: '#333',
    };

    const teamMemberPStyle = {
        color: '#777',
    };

    const contactFormStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    };

    const formGroupStyle = {
        marginBottom: '20px',
        width: '100%',
        maxWidth: '600px',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
    };

    const inputStyle = {
        width: '100%',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
    };

    const textareaStyle = {
        width: '100%',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        resize: 'vertical',
        height: '100px',
    };

    const submitButtonStyle = {
        padding: '10px 20px',
        background: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    };

    const submitButtonHoverStyle = {
        background: '#0056b3',
    };
    const contactContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        marginBottom: '20px',
    };

    const contactHeadingStyle = {
        marginBottom: '20px',
    };

    const contactParagraphStyle = {
        marginBottom: '20px',
    };
    return (
        <>
            <Header />
            <div className="about-us" style={containerStyle}>
                <section className="hero-section" style={sectionStyle}>
                    <div className="container" style={containerMaxWidth}>
                        <div className="flex-container" style={flexContainer}>
                            <div className="text-content" style={textContent}>
                                <h1 style={h1h2Style}>About Us</h1>
                                <p style={paragraphStyle}>Welcome to our company! We are dedicated to providing the best services to our customers.</p>
                                <p style={paragraphStyle}>Founded in 2020, our company has been at the forefront of innovation, delivering high-quality products and services that enhance the lives of our customers. Our team of dedicated professionals works tirelessly to ensure customer satisfaction and drive continuous improvement in everything we do.</p>
                                <p style={paragraphStyle}>Our company values craftsmanship, creativity, and community. We believe in supporting local artisans and fostering an environment where talent can flourish. Our partnerships with local artists and craftspeople allow us to bring unique and high-quality products to our customers.</p>
                            </div>
                            <img src={artisan1} alt="Artisan at work" className="image-size-control" style={imageSizeControl} />
                        </div>
                    </div>
                </section>
                <section className="mission-section" style={sectionStyle}>
                    <div className="container" style={containerMaxWidth}>
                        <div className="flex-container" style={{ ...flexContainer, ...reverseFlex }}>
                            <div className="text-content" style={textContent}>
                                <h2 style={h1h2Style}>Our Mission</h2>
                                <p style={paragraphStyle}>Our mission is to deliver high-quality products that bring value to our customers and positively impact their lives.</p>
                                <p style={paragraphStyle}>We aim to be a leader in our industry by setting standards of excellence in quality, service, and innovation. Our goal is to create long-term value for our customers, employees, and communities through sustainable practices and responsible business operations.</p>
                                <p style={paragraphStyle}>We are committed to fostering a culture of respect, integrity, and inclusivity within our company. We believe that our success is built on the strength of our team and the trust of our customers. Join us on our journey to make a difference in the world through exceptional products and services.</p>
                            </div>
                            <img src={artisan2} alt="Crafts being made" className="image-size-control" style={imageSizeControl} />
                        </div>
                    </div>
                </section>
                <section className="team-section" style={sectionStyle}>
                    <div className="container" style={containerMaxWidth}>
                        <h2 style={{ textAlign: 'center' }}>Meet the Team</h2>
                        <div className="team-members" style={teamMembersStyle}>
                            {teamMembers.map(member => (
                                <div key={member.id} className="team-member" style={teamMemberStyle}>
                                    <img src={member.photo} alt={`${member.name}`} style={teamMemberImgStyle} />
                                    <h3 style={teamMemberH3Style}>{member.name}</h3>
                                    <p style={teamMemberPStyle}>{member.role}</p>
                                    <p style={teamMemberPStyle}>{member.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                <section className="contact-section" style={sectionStyle}>
                <div className="about-us">
                <section className="contact-section">
                    <div className="container">
                        <div className="contact-container" style={contactContainerStyle}>
                            <h2 style={contactHeadingStyle}>Contact Us</h2>
                            <p style={contactParagraphStyle}>If you have any questions or need further information, feel free to reach out to us.</p>
                        </div>
                        <ContactForm />
                    </div>
                </section>
            </div>
                </section>
            </div>
            <Footer />
        </>
    );
}

function ContactForm() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/complaints', formData);
            alert('Complaint submitted successfully.');
        } catch (error) {
            console.error('Error submitting complaint:', error);
            if (error.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                console.log(error.response.data);
                console.log(error.response.status);
                console.log(error.response.headers);
            } else if (error.request) {
                // The request was made but no response was received
                console.log(error.request);
            } else {
                // Something happened in setting up the request that triggered an Error
                console.log('Error', error.message);
            }
            alert('There was an error submitting your complaint. Please try again later.');
        }
    };

    const formGroupStyle = {
        marginBottom: '20px',
        width: '100%',
        maxWidth: '600px',
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
    };

    const inputStyle = {
        width: '100%',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
    };

    const textareaStyle = {
        width: '100%',
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        resize: 'vertical',
        height: '100px',
    };

    const submitButtonStyle = {
        padding: '30px 50px',
        background: 'red',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    };

    const submitButtonHoverStyle = {
        background: '#0056b3',
    };
   

    return (
        <form onSubmit={handleSubmit} className="contact-form" style={formGroupStyle}>
            <div className="form-group" style={formGroupStyle}>
                <label htmlFor="firstName" style={labelStyle}>First Name:</label>
                <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required style={inputStyle} />
            </div>
            <div className="form-group" style={formGroupStyle}>
                <label htmlFor="lastName" style={labelStyle}>Last Name:</label>
                <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required style={inputStyle} />
            </div>
            <div className="form-group" style={formGroupStyle}>
                <label htmlFor="email" style={labelStyle}>Email:</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>
            <div className="form-group" style={formGroupStyle}>
                <label htmlFor="message" style={labelStyle}>Message:</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required style={textareaStyle}></textarea>
            </div>
            <div className="button-container" style={{ display: 'flex', justifyContent: 'center' }}>
                <button type="submit" className="submit-button" style={submitButtonStyle}>Submit</button>
            </div>
        </form>
    );
}
