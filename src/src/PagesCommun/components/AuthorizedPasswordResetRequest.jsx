import React, { useContext, useState,useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AccountService from "../../services/AccountService";
import { Alert } from "react-bootstrap";
import { AuthContext } from '../../helpers/AuthContext';
import { useNavigate } from 'react-router';


function AuthorizedPasswordResetRequest(props) {

    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [successfulReset, setSuccessfulReset] = useState(false);
    const { authState } = useContext(AuthContext);

    const [passwordVisibility, setPasswordVisibilty] = useState(false);
    const [passwordConfirmVisibility, setPasswordConfirmVisibility] = useState(false);
    const [passwordType, setPasswordType] = useState("password");
    const [passwordConfirmType, setPasswordConfirmType] = useState("password");

    const resetPassword = (formData) => {
        setIsSending(true);
        let newPasswordRequest;
        if (props.code) {
            newPasswordRequest = { ...formData, verificationCode: props.code };
        }

        if (authState.status) {
            newPasswordRequest = { ...formData, userId: authState.id };
        }
        console.log(newPasswordRequest);

        AccountService.changePassword(newPasswordRequest).then((response) => {
            console.log(response.data);
            setIsSending(false);

            if (response.data.error) {
                setErrorMessage(response.data.message);
                setShow(true);
            } else {
                setSuccessfulReset(true);
                // navigate("/");
            }
        });
    }

    const initialValues = {
        newPassword: "",
        passwordConfirmation: ""
    }

    const validationSchema = Yup.object().shape({
        newPassword: Yup.string().min(6, "Must be at least 6 characters").required("Please create a password"),
        passwordConfirmation: Yup.string().oneOf([Yup.ref('newPassword'), null], "Passwords do not match!").required("Please confirm your password.")
    });

    const showPassword = () => {
        if (!passwordVisibility) {
            setPasswordType("text");
            setPasswordVisibilty(true);
        } else {
            setPasswordType("password");
            setPasswordVisibilty(false);
        }
    }

    const showPasswordConfirmation = () => {
        if (!passwordConfirmVisibility) {
            setPasswordConfirmType("text");
            setPasswordConfirmVisibility(true);
        } else {
            setPasswordConfirmType("password");
            setPasswordConfirmVisibility(false);
        }
    }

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
        <div className='border container-sm my-5' style={{ "maxWidth": "35rem" }}>
            <h2 className='text-center my-3' >Reset Password</h2>
            {
                !successfulReset ?
                    <Formik
                        onSubmit={resetPassword}
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                    >
                        {({ errors, touched, isValidating }) => (
                            <Form className='mx-3' >
                                <hr />
                                <div className='my-4 row'>
                                    <label className='col-form-label col-sm-4'>New password:</label>
                                    <div className='col-sm-8'>
                                        <Field name="newPassword" type={passwordType} className="field" style={{ width: "60%" }} placeholder='Create a new password...' />
                                        <div className='form-check mt-2'>
                                            <input className="form-check-input" type="checkbox" onClick={showPassword} />
                                            <label className="form-check-label">Show password</label>
                                        </div>
                                        <ErrorMessage name='newPassword' render={message => <div className='text-danger'>{message}</div>} />
                                    </div>
                                </div>
                                <br></br>
                                <div className='my-4 row'>
                                    <label className='col-form-label col-sm-4'>Confirm password:</label>
                                    <div className='col-sm-8'>
                                        <Field name="passwordConfirmation" type={passwordConfirmType} className="field" style={{ width: "60%" }} placeholder='Re-type your new password...' />
                                        <div className='form-check mt-2'>
                                            <input className="form-check-input" type="checkbox" onClick={showPasswordConfirmation} />
                                            <label className="form-check-label">Show password</label>
                                        </div>
                                        <ErrorMessage name='passwordConfirmation' render={message => <div className='text-danger'>{message}</div>} />
                                    </div>
                                </div>


                                <Alert show={show} variant="danger"> <p>{errorMessage}</p> </Alert>

                                <div>
                                    <button type="submit" className="btn btn-primary my-3">Reset Password</button>
                                    {isSending && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
                                </div>
                            </Form>
                        )}
                    </Formik> :
                    <div className='text-center'>
                        <p>Password successfully reset!</p>
                        <p><a href='/login'>Log in</a></p>
                    </div>

            }
        </div>
    );
}

export default AuthorizedPasswordResetRequest;