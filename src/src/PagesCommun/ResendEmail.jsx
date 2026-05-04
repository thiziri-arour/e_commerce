import React, { useState, useContext, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AccountService from "../services/AccountService";
import { Alert } from "react-bootstrap";
import emailVer from '../img/emailVerf.gif';
import logo from "../img/logo.png";
import { useNavigate } from "react-router";



function ResendEmail() {

    const [message, setMessage] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [enteredEmail, setEnteredEmail] = useState("");
    const [isSent, setIsSent] = useState(false);

    const sendEmail = (formData) => {
        setIsSending(true);
        setShowSuccess(false);
        setShowError(false);
        setEnteredEmail(formData.email);

        AccountService.resendEmail(formData).then((response) => {
            console.log(response.data);

            setIsSending(false);

            if (response.data.error) {
                setMessage(response.data.message);
                setShowError(true);
                setShowSuccess(false);
            } else {
                setMessage(response.data.message);
                setShowError(false);
                setShowSuccess(true);
                setIsSent(true);
            }
        });
    }

    const initialValues = {
        email: "",
        emailConfirmation: ""
    }

    const validationSchema = Yup.object().shape({
        email: Yup.string().email("Veuillez entrer une adresse e-mail valide.").required("Email obligatoire."),
        emailConfirmation: Yup.string().oneOf([Yup.ref("email"), null], "L'email ne correspond pas !").required("Veuillez retaper votre adresse e-mail.")
    });
    // backround
    useEffect(() => {
        const body = document.querySelector("body");
        body.style.background =
            "linear-gradient(90deg, rgba(176, 170, 216, 1) 0%, rgba(224, 225, 225, 1) 45%, rgba(165, 218, 224, 1) 87%)";
    }, []);
    //navigate to home
    const navigateHome = useNavigate();
    useEffect(() => {
        const image = document.querySelector("#logo")
        image.addEventListener("click", function () {
            navigateHome("/");
        });
    }, []);
    return (
        <div className="container" style={{ marginTop: "5rem" }}>
            <div className='contact-box' style={{ maxWidth: "675px" }}>
                <div className="left" style={{ backgroundImage: `url(${emailVer})` }}></div>
                <div className="right rightE">
                    <div id="divlogo">
                        <img src={logo} alt="" id="logo" />
                    </div>
                    <h3 >Renvoyer la vérification par e-mail</h3>
                    <br></br>
                    {
                        !isSent ?
                            <div>

                                <Formik
                                    onSubmit={sendEmail}
                                    initialValues={initialValues}
                                    validationSchema={validationSchema}
                                >
                                    {({ errors, touched, isValidating }) => (
                                        <Form className='mx-3'>
                                            <div className='my-4 row'>
                                                <label className='col-form-label col-sm-4'>Email:</label>
                                                <div className='col-sm-8'>
                                                    <Field name="email" type="email" className="field" placeholder='Saisissez votre adresse e-mail...' />
                                                    <ErrorMessage name='email' render={message => <div className='text-danger'>{message}</div>} />
                                                </div>
                                            </div>
                                            <br></br>
                                            <div className='my-4 row'>
                                                <label className='col-form-label col-sm-4'>Confirmez votre email:</label>
                                                <div className='col-sm-8'>
                                                    <Field name="emailConfirmation" type="email" className="field" placeholder="Retaper l'Adresse Email..." />
                                                    <ErrorMessage name='emailConfirmation' render={message => <div className='text-danger'>{message}</div>} />
                                                </div>
                                            </div>

                                            <Alert show={showError} variant="danger"> <p className='text-center my-auto'>{message}</p> </Alert>

                                            <div className="emailR">
                                                <button type="submit" className="btn">Envoyer un e-mail</button>
                                                {isSending && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
                                            </div>

                                        </Form>
                                    )}
                                </Formik>
                            </div> :
                            <div>
                                <p style={{ color: "#978CEB" }} className='text-danger' >Un nouvel e-mail de vérification a été envoyé à {enteredEmail} </p>
                            </div>
                    }
                </div>




            </div>
        </div >

    );
}

export default ResendEmail;