import React, { useState, useContext, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Alert } from "react-bootstrap";
import AccountService from "../services/AccountService";
import PasswordResetEmailSent from "../PagesCommun/components/PasswordResetEmailSent";
import forgotp from '../img/fogotp.jpg';
import logo from "../img/logo.png";
import { useNavigate } from "react-router";

function ForgotPassword() {

    const [message, setMessage] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [enteredEmail, setEnteredEmail] = useState("");
    const [isSent, setIsSent] = useState(false);

    const resetPassword = (formData) => {
        setIsSending(true);
        setEnteredEmail(formData.email);

        AccountService.emailPasswordReset(formData).then((response) => {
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
                setIsSent(true)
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
        <div className="container" style={{ marginTop: "7rem" }}>
            <div className='contact-box' style={{ minWidth: "650px" }}>
                <div className="left" style={{ backgroundImage: `url(${forgotp})` }}></div>
                <div className="right rightE">
                    <div id="divlogo">
                        <img src={logo} alt="" id="logo" />
                    </div>
                    <h3 className='text-center my-3' >Forgot Password</h3>
                    {
                        !isSent ?
                            <div>
                                <Formik
                                    onSubmit={resetPassword}
                                    initialValues={initialValues}
                                    validationSchema={validationSchema}
                                >
                                    {({ errors, touched, isValidating }) => (
                                        <Form className='mx-3'>
                                            <hr />
                                            <div className='my-4 row'>
                                                <label className='col-form-label col-sm-4'>Email:</label>
                                                <div className='col-sm-8'>
                                                    <Field name="email" type="email" className="field" placeholder='Saisissez votre adresse e-mail...' />
                                                    <ErrorMessage name='email' render={message => <div className='text-danger'>{message}</div>} />
                                                </div>
                                            </div>
                                            <div className='my-4 row'>
                                                <label className='col-form-label col-sm-4'>Confirm Email:</label>
                                                <div className='col-sm-8'>
                                                    <Field name="emailConfirmation" type="email" className="field" placeholder="Retaper l'Adresse Email..." />
                                                    <ErrorMessage name='emailConfirmation' render={message => <div className='text-danger'>{message}</div>} />
                                                </div>
                                            </div>

                                            <Alert show={showError} variant="danger"> <p className='text-center my-auto'>{message}</p> </Alert>

                                            <div>
                                                <button type="submit" className="btn" >Envoyer un e-mail</button>
                                                {isSending && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
                                            </div>

                                        </Form>
                                    )}
                                </Formik>
                            </div> :
                            <div>
                                <p className='text-center' >Password reset email has been sent to {enteredEmail} </p>
                            </div>
                    }
                </div>


            </div>
        </div>

    );
}

export default ForgotPassword;