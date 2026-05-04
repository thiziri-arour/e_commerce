import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import AccountService from "../services/AccountService";
import logo from "../img/logo.png";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import fr from 'date-fns/locale/fr'; // Import French locale
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faXmark, faTimes, faCameraRotate } from '@fortawesome/free-solid-svg-icons';


function CreerCompte() {




    const navigate = useNavigate();
    const [usernameTaken, setUsernameTaken] = useState(false);
    const [emailTaken, setEmailTaken] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [passwordVisibility, setPasswordVisibilty] = useState(true);
    const [passwordConfirmVisibility, setPasswordConfirmVisibility] = useState(true);
    const [passwordType, setPasswordType] = useState("password");
    const [passwordConfirmType, setPasswordConfirmType] = useState("password");

    const initialValues = {
        nom_utilisateur: "",
        email: "",
        mdp: "",
        numtel: "",
        role: "",
        nom: "",
        prenom: "",
        sexe: "",
        ville: "",
        adress: ""
    }

    const validationSchema = Yup.object().shape({
        nom: Yup.string().min(1, 'Trop court!').max(30, "Trop long! 30 caractères maximum.").required("Last name required."),
        prenom: Yup.string().min(1, 'Trop court!').max(30, "Trop long! 30 caractères maximum.").required("first name required."),
        email: Yup.string().email("S'il vous plaît, mettez une adresse email valide.").required("Email obligatoire."),
        nom_utilisateur: Yup.string().max(30, "Trop long! 30 caractères maximum.").required("you have to fill this space").matches(/^[A-Za-z0-9_]+$/, "Le nom d'utilisateur ne peut comporter ni caractères spéciaux ni espaces."),
        mdp: Yup.string().matches(/^(?=.*[0-9])(?=.*[a-zA-Z])([a-zA-Z0-9]+)$/, "Le mot de passe doit comporter au moins 8 caractères et inclure au moins un chiffre.").min(8, 'Must be at least 8 characters long').required("Please provide a password."),
        mdpconfirmation: Yup.string().oneOf([Yup.ref('mdp'), null], "Les mots de passe ne correspondent pas !").required("confirme your password"),
        numtel: Yup.number().integer().typeError("Veuillez entrer un numéro de téléphone valide").test("len", "Le numéro de téléphone doit comporter exactement 10 chiffres.", (val) => val.toString().length === 9).required("Veuillez saisir votre numéro de téléphone."),
        role: Yup.string().required('Le rôle est obligatoire').oneOf(['client', 'proprietaireMagasin'], 'the role has to be a client or an artisan'),
        date_naissance: Yup.date().required('Date de naissance est requise'),
        sexe: Yup.string().required("Sexe obligatoire"),
        ville: Yup.string().required("Ville obligatoire"),
        adress: Yup.string().required("Adresse obligatoire"),
    });

    const validateUsername = (value) => {

        AccountService.findUsername({ nom_utilisateur: value }).then((response) => {

            if (response.data) {
                setUsernameTaken(true);
            } else {
                setUsernameTaken(false);
            }
        });

        let error;
        if (usernameTaken) {
            error = "Le nom d'utilisateur est déjà pris !";
        }
        return error;
    }

    const validateEmail = (value) => {

        AccountService.findEmail({ email: value }).then((response) => {

            if (response.data) {
                setEmailTaken(true);
            } else {
                setEmailTaken(false);
            }
        });

        let error;
        if (emailTaken) {
            error = "L'adresse e-mail est déjà associée à un autre compte.";
        }
        return error;
    }

    const registerUser = (newAccountData) => {
        setIsSending(true);

        /* A successful registration will take you to the home page */
        AccountService.register(newAccountData).then((response) => {
            // console.log(response.data);
            setIsSending(false);
            navigate("/registration-success");
        });

    }

    const showPassword = () => {
        if (!passwordVisibility) {
            setPasswordType("password");
            setPasswordVisibilty(true);

        } else {
            setPasswordType("text");
            setPasswordVisibilty(false);
        }
    }

    const showPasswordConfirmation = () => {
        if (!passwordConfirmVisibility) {
            setPasswordConfirmType("password");
            setPasswordConfirmVisibility(true);
        } else {
            setPasswordConfirmType("text");
            setPasswordConfirmVisibility(false);
        }
    }


    useEffect(() => {
        const body = document.querySelector("body");
        body.style.background =
            "linear-gradient(90deg, rgba(176, 170, 216, 1) 0%, rgba(224, 225, 225, 1) 45%, rgba(165, 218, 224, 1) 87%)";
    }, []);




    /*** */
    useEffect(() => {
        //wilaya
        const wilayas = [
            "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar",
            "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger",
            "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma",
            "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla", "Oran", "El Bayadh",
            "Illizi", "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt",
            "El Oued", "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent",
            "Ghardaïa", "Relizane", "El M'ghair", "El Meniaa", "Ouled Djellal", "Béni Abbès", "Timimoun",
            "Touggourt", "Djanet", "In Salah", "In Guezzam"
        ];
        const select = document.getElementById("wilayas");
        wilayas.forEach(wilaya => {
            const option = document.createElement("option");
            option.text = wilaya;
            select.add(option);
        });
    }, []);
    //continuer
    const [showInfo1, setShowInfo1] = useState(true);
    const [showInfo2, setShowInfo2] = useState(false);

    const handleContinuerClick = () => {
        const message = document.querySelectorAll(".text-danger");
        const inputs = document.querySelectorAll("#info1 input");
        let allEmpty = true;
        inputs.forEach((input) => {
            if (input.value.trim() === "") {
                allEmpty = false;
            }
        });
        console.log("message.length === 0" + message.length === 0)
        console.log("(message.length" + message.length)
        console.log("allEmpty" + allEmpty)
        if ((message.length === 0) && (allEmpty)) {
            setShowInfo1(false);
            setShowInfo2(true);
        }
    };

    const handleReturne = () => {
        setShowInfo1(true);
        setShowInfo2(false);

    };

    //navigate to home
    const navigateHome = useNavigate();
    useEffect(() => {
        const image = document.querySelector("#logo")
        image.addEventListener("click", function () {
            navigateHome("/");
        });
    }, []);
    console.log("showInfo1" + showInfo1)
    console.log("showInfo2" + showInfo2)
    return (
        < >
            <div className="container">
                <div className="contact-box">
                    <div className="left"></div>
                    <div className="right">
                        <div id="divlogo">
                            <img src={logo} alt="" id="logo" />
                        </div>
                        <h2>creat an account</h2>
                        <Formik
                            initialValues={initialValues}
                            onSubmit={registerUser}
                            validationSchema={validationSchema}
                        >
                            {({ errors, touched, isValidating }) => (
                                <Form >
                                    <div id="info1" style={{
                                        display: showInfo1 ? "block" : "none"
                                    }}>
                                        <label htmlFor="" className="label">user name</label>
                                        <Field name="nom_utilisateur" validate={validateUsername} className="field" placeholder='user name' />
                                        <ErrorMessage name='nom_utilisateur' render={message => <div className='text-danger' >{message}</div>} />

                                        <label htmlFor="" className="label">Email</label>
                                        <Field type="email" name="email" validate={validateEmail} className="field" placeholder='email adress' />
                                        <ErrorMessage name='email' render={message => <div className='text-danger'>{message}</div>} />

                                        <div className="mot" style={{ marginTop: "15px" }}>
                                            <div>
                                                <label htmlFor="" className="label">password</label>
                                                <Field name="mdp" type={passwordType} className="fieldMot" id="pswd" placeholder='at least 8 caracteres' />
                                                <span className="password-toggle-icon" onClick={showPassword}>
                                                    {passwordVisibility ? (
                                                        <i className="far fa-eye"></i>
                                                    ) : (
                                                        <i className="far fa-eye-slash"></i>
                                                    )}
                                                </span>
                                                <ErrorMessage name='mdp' render={message => <div className='text-danger'>{message}</div>} />

                                                <span
                                                    id="message"
                                                    className="label"
                                                    style={{
                                                        color: "#978CEB",
                                                        textTransform: "math-auto",
                                                    }}
                                                ></span>
                                            </div>
                                            <div>
                                                <label htmlFor="" className="label">Confirme</label>
                                                <Field name="mdpconfirmation" type={passwordConfirmType} className="fieldMot" id="pswdcon" placeholder='Confirme your password' />
                                                <span className="password-toggle-icon" onClick={showPasswordConfirmation}>
                                                    {passwordConfirmVisibility ? (
                                                        <i className="far fa-eye"></i>
                                                    ) : (
                                                        <i className="far fa-eye-slash"></i>
                                                    )}
                                                </span>
                                                <ErrorMessage name='mdpconfirmation' render={message => <div className='text-danger'>{message}</div>} />
                                                <span
                                                    id="messagecon"
                                                    className="label"
                                                    style={{
                                                        color: "#978CEB",
                                                        textTransform: "math-auto",
                                                    }}
                                                ></span>
                                            </div>
                                        </div>


                                        <label htmlFor="" className="label">phone number:</label>
                                        <Field name="numtel" type="TEXT" className="field" placeholder='phone number' />
                                        <ErrorMessage name='numtel' render={message => <div className='text-danger'>{message}</div>} />


                                        <div style={{ marginTop: "1%" }}>
                                            <p className="label" style={{ marginTop: "3px" }} id="p">
                                                commercial role:
                                            </p>
                                            <br />
                                        </div>
                                        <div className="radio">
                                            <Field type="radio" name="role" id="acheteur" value="client" />
                                            <label htmlFor="acheteur" className="label1">client</label><br />
                                            <Field type="radio" name="role" id="vendeur" value="proprietaireMagasin" />
                                            <label htmlFor="vendeur" className="label1">artisan</label>
                                        </div>
                                        <ErrorMessage name='role' render={message => <div className='text-danger'>{message}</div>} />


                                        <div style={{ marginTop: '2%' }}>
                                            <input type="checkbox" required />
                                            <label htmlFor="" className="label1">
                                               when creating an account ,i confirm that i am 18 or more.
                                            </label><br />
                                        </div>
                                        <br></br>
                                        <p className="label" >you have an account ? <a href="/login">log in</a></p>



                                        <button className="btn" type="button" onClick={handleContinuerClick}>Continue</button>
                                    </div>
                                    <div id="info2" style={{ display: showInfo2 ? "block" : "none" }}>
                                        <div className="ArrowLeft" onClick={handleReturne}> <FontAwesomeIcon icon={faArrowLeft} /></div>

                                        <div className="mot">
                                            <div>
                                                <label htmlFor="" className="label">familly name</label>
                                                <Field name="nom" type="text" className="fieldNom" placeholder='Nom' />
                                                <ErrorMessage name='nom' render={message => <div className='text-danger'>{message}</div>} />
                                            </div>

                                            <div>
                                                <label htmlFor="" className="label">name</label>
                                                <Field name="prenom" type="text" className="fieldNom" placeholder='Prenom' />
                                                <ErrorMessage name='prenom' render={message => <div className='text-danger'>{message}</div>} />
                                            </div>
                                        </div>


                                        <label htmlFor="date_naissance" className="label">
                                            birth date
                                        </label>
                                        <Field
                                            name="date_naissance"
                                            render={({ field, form }) => (
                                                <DatePicker
                                                    {...field}
                                                    className="field"
                                                    placeholderText="Date De Naissance"
                                                    maxDate={new Date().setFullYear(new Date().getFullYear() - 18)}
                                                    selected={field.value ? new Date(field.value) : null}
                                                    showYearDropdown
                                                    scrollableYearDropdown
                                                    locale={fr}
                                                    dateFormat="dd/MM/yyyy"
                                                    onChange={(date) => form.setFieldValue(field.name, date)} // Update field value on date change
                                                />
                                            )}
                                        />
                                        {errors.date_naissance && touched.date_naissance && (<div className="text-danger">{errors.date_naissance}</div>)}

                                        <label htmlFor="sexe" className="label">
                                            Sexe
                                        </label>
                                        <Field as="select" name="sexe" className="field" required>
                                            <option value="">--Choisir--</option>
                                            {['Homme', 'Femme'].map((option) => (
                                                <option key={option} value={option}>
                                                    {option}
                                                </option>
                                            ))}
                                        </Field>
                                        <ErrorMessage name='sexe' render={message => <div className='text-danger'>{message}</div>} />

                                        <label htmlFor="ville" className="label">city</label>
                                        <Field as="select" id="wilayas" name="ville" className="field">
                                            <option value="">--Select--</option>
                                        </Field>
                                        <ErrorMessage name='ville' render={message => <div className='text-danger'>{message}</div>} />

                                        <label htmlFor="adress" className="label">
                                            Adress
                                        </label>
                                        <Field as="textarea" name="adress" className="field" placeholder="Adresse" required />
                                        <ErrorMessage name='adress' render={message => <div className='text-danger'>{message}</div>} />


                                        <div>
                                            <button type="submit" className="btn">Confirme</button>
                                            <br></br>
                                            {isSending && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
                                        </div>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </div >
        </>
    );
}

export default CreerCompte;