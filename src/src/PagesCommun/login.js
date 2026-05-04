import React, { useState, useContext, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import logo from '../img/logo.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AuthContext } from '../helpers/AuthContext';
import AccountService from '../services/AccountService';
import { useNavigate } from 'react-router';
import Alert from 'react-bootstrap/Alert';
import axios from 'axios'
import '../cssfiles/login.css';
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Login() {

  const [showPassword, setShowPassword] = useState(false);
  const passwordInput = document.querySelector("#pswd")
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
    passwordInput.focus();
  };



  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loginError, setLoginError] = useState("");
  const { setAuthState } = useContext(AuthContext);
  const [isSending, setIsSending] = useState(false);
  const [passwordVisibility, setPasswordVisibilty] = useState(false);
  const [passwordType, setPasswordType] = useState("mdp");

  const initialValues = {
    user: "",
    password: ""
  }

  const login = async (data) => {
    console.log(data);

    setShow(false);
    setIsSending(true);
    try {
      const response = await AccountService.login(data);
      console.log(response.data);
      setIsSending(false);

      if (response.data.error) {
        setLoginError(response.data.message);
        setShow(true);
      } else {
        const user = response.data.user;
        console.log(user);
        const etatResponse = await axios.post(`http://localhost:8080/getEtat/${user.id}`);
        const etat = etatResponse.data;
        console.log(etat);
        if (etat === "bloque") {
          alert("Votre compte est bloqué par l'administrateur !");
        } else {
          localStorage.setItem("accessToken", response.data.accessToken);
          setAuthState({
            status: true,
            id: user.id,
            nom_utilisateur: user.nom_utilisateur,
            email: user.email,
            numtel: user.numtel,
            role: user.role,
            nom: user.nom,
            prenom: user.prenom,
            sexe: user.sexe,
            ville: user.ville,
            adress: user.adress
          });

          if (user.role === "client") {
            navigate("/");
          } else if (user.role === "admin" ) {
            navigate("/ComptesUtilisateur");
          } else if (user.role === "proprietaireMagasin" || user.role === "gestionnaireMagasin") {
            navigate("/MonMagasin");
          }
        }
      }
    } catch (error) {
      console.error("Error logging in:", error);
      setIsSending(false);
    }
  };

  const validationSchema = Yup.object().shape({
    user: Yup.string().required("Veuillez saisir votre email ou votre nom d'utilisateur."),
    password: Yup.string().required("S'il vous plait entrez votre mot de passe.")
  });

  /*const showPassword = () => {
      if (!passwordVisibility) {
          setPasswordType("text");
          setPasswordVisibilty(true);
      } else {
          setPasswordType("password");
          setPasswordVisibilty(false);
      }
  }*/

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
  //

  return (
    <div className="container">
      <div className="contact-box">
        <div className="left" />
        <div className="right">
          <div id="divlogo"><img src={logo} alt="" id="logo" /></div>
          <h3>Se connecter</h3>
          <p style={{ marginBottom: '30px' }}>Bienvenue, connectez-vous pour accéder à toutes les fonctionnalités de
            notre site.</p>

          <Formik
            initialValues={initialValues}
            onSubmit={login}
            validationSchema={validationSchema}
          >
            {({ errors, touched, isValidating }) => (
              <Form action>
                <label htmlFor="" className="label">Email ou nom d'utilisateur</label>
                <Field className="field" placeholder="Adresse email" name="user" />
                <ErrorMessage className="mess" name='user' render={message => <div className='text-danger' style={{ height: "1px" }}>{message}</div>} />
                <label htmlFor="" className="label" style={{ marginTop: '25px' }}>Mot de passe</label>
                <div className="divMot">
                  <Field type={showPassword ? 'text' : 'password'} className="fieldMot login" id="pswd" placeholder="Mot de passe" name="password" style={{ width: '100%' }} />
                  <ErrorMessage name='password' render={message => <div className='text-danger'>{message}</div>} />

                  <span className="eye">
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} id="showPassword" onClick={handleShowPassword} />
                  </span>
                </div>
                <span id="message" className="label" style={{ color: '#2306fb', textTransform: 'math-auto' }}> </span>


                <div>
                  <p style={{ margin: '4% 0' }}>Envie de nous rejoindre ? <a href="/CreerCompte">Créer un compte</a></p>
                  <p>Besoin d'un nouveau lien de vérification par e-mail ? <a href="/resend-email">Envoyer maintenant</a> </p>
                  <br></br>
                  <p> <a href="/forgot-password">Mot de passe oublié ?</a> </p>
                </div>

                <Alert show={show} variant="danger"> <p className='text-center my-auto' style={{ color: "#f27676" }}>{loginError}</p> </Alert>

                <div>
                  <button type="submit" className="btn" style={{ margin: '2% 0 0' }}>Connexion</button>
                  {isSending && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
                </div>
                <br></br>
              </Form>
            )}
          </Formik>

        </div>
      </div>
    </div>
  )
}

export default Login;