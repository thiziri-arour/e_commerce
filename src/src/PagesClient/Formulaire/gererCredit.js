import React, { useEffect, useState, useContext } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { AuthContext } from '../../helpers/AuthContext';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import Header from '../comp/header';
import '../../cssfiles/font-family.css';
import '../../cssfiles/styleClient.css';
import '../../cssfiles/Responsive.css';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function GererCredit() {
  


  let navigate = useNavigate();
  const [message, setMessage] = useState("");


  const { authState, setAuthState } = useContext(AuthContext);
  const [usernameTaken, setUsernameTaken] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [currentUser, setCurrentUser] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [initialValues, setInitialValues] = useState({
    num_carte: ""
  });

  useEffect(() => {
    setCurrentUser(authState);
    setInitialValues(previousState => {
      return {
        ...previousState,
        nom_utilisateur: authState.nom_utilisateur,
        id: authState.id,
        role: authState.role
      };
    });
  }, [authState]);

  const validationSchema = Yup.object().shape({
    num_carte: Yup.number()
      .integer("Le numéro de carte doit être un nombre entier")
      .positive("Le numéro de carte doit être positif")
      .min(1000000000000000, "Le numéro de carte doit contenir exactement 16 chiffres")
      .max(9999999999999999, "Le numéro de carte doit contenir exactement 16 chiffres")
      .required("Ce champ est obligatoire"),
  });

  const saveChanges = async (formData) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`http://localhost:8080/validateCard/${authState.id}`, null, {
        params: {
          num_carte: formData.num_carte
        }
      });
      const success = response.data;
      if (success) {
        alert("Carte validée avec succès, et votre crédit a été mis à jour!");
        setTimeout(() => {
          setIsLoading(false);
          navigate('/profil/:username');
        }, 1000);
      } else {
        alert("Le numéro de carte que vous avez saisi est invalide");
        setIsLoading(false);
      }
    } catch (error) {
    }
  };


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
      <div className="box-formulaire">
        <div className="header-formulaire">
          <p>
            <FontAwesomeIcon icon={faCircleUser} />
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          onSubmit={saveChanges}
          validationSchema={validationSchema}
        >
          {({ errors, touched, isValidating, values, setFieldValue }) => (
            <div className="input-formulaire">
              <Form action="">
                <label htmlFor="num_carte">Le numéro de la carte :</label>
                <Field style={{ marginBottom: "30px" }}
                  type="number"
                  id="name"
                  name="num_carte"
                  placeholder="Entrez le numéro de la carte de recharge"
                  onChange={(event) => {
                    setFieldValue('num_carte', event.target.value);
                    setCurrentUser(previousState => {
                      return { ...previousState, num_carte: event.target.value };
                    });
                  }}
                />
                <ErrorMessage name='num_carte' render={message => <div className='text-danger'>{message}</div>} />
                <br />

                <div className="btn-of-formulaire">

                  <Link to={"/profil/:username"}><button type="button"><span>Annuler</span></button></Link>

                  <button type="submit" onClick={saveChanges}>
                    <span>Valider</span>
                  </button>
                </div>
                {isLoading && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}
              </Form>
            </div>
          )}
        </Formik>
      </div>
    </>
  );
}
