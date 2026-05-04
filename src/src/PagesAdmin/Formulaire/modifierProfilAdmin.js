import { React, useEffect, useState, useContext } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import AccountService from '../../services/AccountService';
import CloudinaryService from '../../services/CloudinaryService';
import CropModal from '../../crop/CropModal';
import { AuthContext } from '../../helpers/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import HeaderAdmin from '../comp/headerAdmin'
import '../../cssfiles/font-family.css';
import '../../cssfiles/styleClient.css';
import '../../cssfiles/Responsive.css';
import Modal from 'react-bootstrap/Modal';


export default function ModifierProfile() {





    const { authState, setAuthState } = useContext(AuthContext);
    const [usernameTaken, setUsernameTaken] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [showCropModal, setShowCropModal] = useState(false);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [showFileUpload, setShowFileUpload] = useState(false);
    //const [imageURL, setImageURL] = useState(authState.profilePicture);
    const [selectedFile, setSelectedFile] = useState(0);
    const SUPPORTED_FORMATS = ["image/jpg", "image/jpeg", "image/png"];
    const [initialValues, setInitialValues] = useState({
        nom_utilisateur: authState.nom_utilisateur,
        email: authState.email,
        numtel: authState.numtel,
        role: authState.role,
        nom: authState.nom,
        prenom: authState.prenom,
        sexe: authState.sexe,
        ville: authState.ville,
        adress: authState.adress
    });




    //const DEFAULT_PROFILE_PICTURE = "https://res.cloudinary.com/dosaz9hwm/image/upload/v1683879160/shopping_np3fu6.jpg";
    //const [isDefaltImage, setIsDefaultImage] = useState(true);

    const MAX_COUNT = 250;
    const [charactersLeft, setCharactersLeft] = useState(MAX_COUNT);


    useEffect(() => {
        checkInitialBio();
    }, [authState]);

    useEffect(() => {
        setCurrentUser(authState);
        console.log("authState values (edit profile page):");
        console.log(authState);
        setInitialValues(previousState => {
            return {
                ...previousState,
                nom_utilisateur: authState.nom_utilisateur,
                email: authState.email,
                numtel: authState.numtel,
                role: authState.role,
                nom: authState.nom,
                prenom: authState.prenom,
                sexe: authState.sexe,
                ville: authState.ville,
                adress: authState.adress
            }
        });

    }, [authState]);

    const checkInitialBio = () => {
        if (authState.bio) {
            let bio = authState.bio;

            setCharactersLeft(MAX_COUNT - bio.length);
        }
    }


    const validationSchema = Yup.object().shape({
        name: Yup.string().max(30, "Too long! Maximum 30 characters").required("A display name is required."),
        username: Yup.string().max(30, "Too long! Maximum 30 characters").required("Username is required").matches(/^[A-Za-z0-9_]+$/, "Username cannot contain special characters or white spaces"),
        bio: Yup.string().max(250, "Too long! Maximum 250 characters.").nullable(),

    });

    const saveChanges = (formData) => {
        setIsLoading(true);
        setShowSuccessModal(false);
        console.log(formData);
        console.log(currentUser);

        let updatedProfile = { ...currentUser, id: authState.id };
        console.log(updatedProfile);

        updateProfile(updatedProfile);


        console.log(formData);


    }

    const updateProfile = (updatedProfile) => {

        AccountService.editProfile(updatedProfile).then((response) => {

            if (!response.data.error) {
                let newAccessToken = response.data.accessToken;
                let user = response.data.user;
                console.log(user);

                localStorage.setItem("accessToken", newAccessToken);

                setAuthState({
                    ...authState,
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

                navigate(`/account/settingsAdmin`);
            } else {
                setShowSuccessModal(false);
            }
            setIsLoading(false);
        });
    }

    const validateUsername = (value) => {

        AccountService.findUsername({ nom_utilisateur: value }).then((response) => {

            console.log(response.data);
            let utilisateur = response.data;

            if (utilisateur && utilisateur.nom_utilisateur !== authState.nom_utilisateur) {
                setUsernameTaken(true);
            } else {
                setUsernameTaken(false);
            }
        });

        let error;
        if (usernameTaken) {
            error = "Le nom d'utilisateur est déja utilisé !";
        }
        return error;
    }

    const countCharactersLeft = (value) => {
        console.log(value);
        const charsLeft = MAX_COUNT - value.length;
        setCharactersLeft(charsLeft);
    }


    /*                        <label htmlFor="date_naissance">Date de naissance :</label>
                        <Field type="date" name="date_naissance" required 
                                    onChange={(event) => {
                                        setFieldValue('date_naissance', event.target.value)
                                        setCurrentUser(previousState => {
                                            return {...previousState, date_naissance: event.target.value}
                                        });
                                        countCharactersLeft(event.target.value);
                                    }}/>
                        <br /> 
*/
    useEffect(() => {
        const elements = document.querySelectorAll(".element");
        elements[6].classList.add("active");
    }, []);
    const navigate = useNavigate();
    useEffect(() => {
        const button = document.querySelector(".btnA")
        button.addEventListener("click", function () {
            navigate(`/profilAdmin/${authState.nom_utilisateur}`);
        });
    }, []);



        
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
            <HeaderAdmin />
            <div className="box-formulaire">
                <div className="header-formulaire">
                    <p>
                        <FontAwesomeIcon icon={faCircleUser} />
                    </p>
                </div>

                <Formik
                    enableReinitialize={true}
                    initialValues={initialValues}
                    onSubmit={saveChanges}
                    validationSchema={validationSchema}
                >
                    {({ errors, touched, isValidating, values, setFieldValue }) => (

                        <div className="input-formulaire">
                            <Form action="">
                                <label htmlFor="nom">Nom :</label><br />
                                <Field type="text" id="name" name="nom" placeholder="Nom"
                                    onChange={(event) => {
                                        setFieldValue('nom', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, nom: event.target.value }
                                        });
                                    }} />
                                <br />

                                <label htmlFor="prenom">Prénom :</label><br />
                                <Field type="text" name="prenom" placeholder="Prénom"
                                    onChange={(event) => {
                                        setFieldValue('prenom', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, prenom: event.target.value }
                                        });
                                    }} />
                                <br />

                                <label htmlFor="nom_utilisateur">Nom d'utilisateur :</label><br />
                                <Field validate={validateUsername} type="text" name="nom_utilisateur" placeholder="Nom d'utilisateur"
                                    onChange={(event) => {
                                        setFieldValue('nom_utilisateur', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, nom_utilisateur: event.target.value }
                                        });
                                    }} />
                                <br />

                                <label htmlFor="numtel">Numéro de téléphone :</label><br />
                                <input
                                    type="text"
                                    value="+213"
                                    style={{ width: "60px", padding: "0.5rem", marginBottom: "0px", marginRight: "5px" }}
                                />
                                <Field type="text" name="numtel" placeholder="0 00 00 00 00" style={{ marginLeft: "0", width: "calc(80% - 65px)" }}
                                    onChange={(event) => {
                                        setFieldValue('numtel', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, numtel: event.target.value }
                                        });
                                    }} />
                                <br />
                                <br></br>

                                <label htmlFor="adr">Adresse :</label><br />
                                <Field as='textarea' name="adress" className="field" placeholder='enter votre adresse'
                                    onChange={(event) => {
                                        setFieldValue('adress', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, adress: event.target.value }
                                        });
                                        countCharactersLeft(event.target.value);
                                    }} />
                                <br />

                                <label htmlFor="ville">Ville :</label><br />
                                <Field type="text" name="ville" placeholder="Ville" required
                                    onChange={(event) => {
                                        setFieldValue('ville', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, ville: event.target.value }
                                        });
                                        countCharactersLeft(event.target.value);
                                    }} />
                                <br />

                                <label htmlFor="sexe">Sexe :</label><br />
                                <Field type="text" name="sexe" placeholder="Sexe" required
                                    onChange={(event) => {
                                        setFieldValue('sexe', event.target.value)
                                        setCurrentUser(previousState => {
                                            return { ...previousState, sexe: event.target.value }
                                        });
                                        countCharactersLeft(event.target.value);
                                    }} />
                                <br />


                                <div className="btn-of-formulaire">
                                    <button type="reset" className='btnA'>
                                        <span>Cancel</span>
                                    </button>
                                    <button type="submit" onClick={() => saveChanges(values)} className='btnB'>
                                        <span>Confirmer</span>
                                    </button>
                                    {/* onClick={() => saveChanges(values)} */}
                                </div>
                                {isLoading && <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>}

                            </Form>
                        </div>

                    )}
                </Formik>
                {/* Modal for saving changes */}
                <Modal
                    show={showSuccessModal}
                    onHide={() => {
                        setShowSuccessModal(false);
                        window.location.reload();
                    }}
                    size='sm'
                    centered
                >
                    <Modal.Header closeButton></Modal.Header>
                    <Modal.Body>
                        <p className='text-center my-auto'>Profile successfully updated!</p>
                    </Modal.Body>
                </Modal>

                {/* Modal for reverting back to initial values */}
                <Modal
                    show={showCancelModal}
                    onHide={() => setShowCancelModal(false)}
                    size='sm'
                    centered
                >
                    <Modal.Header closeButton></Modal.Header>
                    <Modal.Body>
                        <p className='text-center my-auto'>Successfully discarded changes.</p>
                    </Modal.Body>
                </Modal>

            </div>
        </>
    )
}
