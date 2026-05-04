
import React from 'react'
import { useState, useEffect } from 'react';
import Header from './comp/header'
import commander1 from '../img/commander1.png';
import commander2 from '../img/commander2.png';
import commander3 from '../img/commander3.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck as faCircleCheckR } from '@fortawesome/free-regular-svg-icons'
import { faCircleCheck as faCircleCheckS } from '@fortawesome/free-solid-svg-icons'
import { useContext } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

export default function Commander() {




    const { authState, setAuthState } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    let navigate = useNavigate();
    const [message, setMessage] = useState("");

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

    useEffect(() => {
        setCurrentUser(authState);
        console.log("authState values (edit profile page):");
        console.log(authState);
        setInitialValues(previousState => {
            return {
                ...previousState,
                nom_utilisateur: authState.nom_utilisateur,
                id: authState.id,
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

    const [check1, setCheck1] = useState(true);
    const [check2, setCheck2] = useState(true);


    const handleCheck1 = () => {
        setCheck1(!check1);
    };
    const handleCheck2 = () => {
        setCheck2(!check2);
    };
    const handleCheck3 = () => {
        setCheck1(check1);
    };
    const handleCheck4 = () => {
        setCheck2(check2);
    };

    const navigate1 = useNavigate()



























    useEffect(() => {
        // commander 
        const firstSection = document.querySelector('.comm1');
        const secondSection = document.querySelector('.comm2');
        const thirdSection = document.querySelector('.comm3');
        const nextButton1 = document.querySelector('.next-section1');
        const nextButton2 = document.querySelector('.next-section2');
        const previousButton2 = document.querySelector('.previous-section2');
        const previousButton3 = document.querySelector('.previous-section3');
        const btnn1 = document.querySelector(".bttn1");
        const btnn2 = document.querySelector(".bttn2");
        const btnn3 = document.querySelector(".bttn3");

        nextButton1.addEventListener('click', function (event) {
            const requiredInputs = document.querySelectorAll('.comm1 [required]');
            let allInputsFilled = true;
            requiredInputs.forEach(function (input) {
                if (!input.value) {
                    allInputsFilled = false;
                }
            });
            if (!allInputsFilled) {
                event.preventDefault();
                alert('Veuillez remplir tous les champs obligatoires avant de passer à la livraison.');
            }
            else {
                firstSection.style.display = 'none';
                secondSection.style.display = 'grid';
                btnn1.style.display = "none"
                btnn2.style.display = "flex"
                handleCheck1();
            }
        });

        nextButton2.addEventListener('click', () => {
            secondSection.style.display = 'none';
            thirdSection.style.display = 'grid';
            btnn2.style.display = "none"
            btnn3.style.display = "flex"
            handleCheck2();
        });

        previousButton2.addEventListener('click', () => {
            firstSection.style.display = 'grid';
            secondSection.style.display = 'none';
            btnn2.style.display = "none"
            btnn1.style.display = "flex"
            handleCheck3();
        });

        previousButton3.addEventListener('click', () => {
            secondSection.style.display = 'grid';
            thirdSection.style.display = 'none';
            btnn3.style.display = "none"
            btnn2.style.display = "flex"
            handleCheck4();
        });


    }, []);




    /************************************************************ */


    const [userCredit, setUserCredit] = useState(0);
    const [totalPrice, setTotalPrice] = useState(0);

    useEffect(() => {
        axios.get(`http://localhost:8080/GetCreditUser/${authState.id}`)
            .then(response => {
                setUserCredit(response.data);
            })
            .catch(error => {
                console.log(error);
            });

        axios.get(`http://localhost:8080/getTotalPricePanier/${authState.id}`)
            .then(response => {
                setTotalPrice(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);


    const saveChanges = async (formData) => {
        setIsLoading(true);

        if (formData.meth_payement === "par crédit rechargé" && userCredit < totalPrice) {
            alert("Votre crédit est insuffisant pour payer cette commande.");
            setIsLoading(false);
            return;
        }

        try {
            await axios.post(`http://localhost:8080/commander/${authState.id}`, null, {
                params: {
                    adr_livraison: formData.adr_livraison,
                    meth_livraison: formData.meth_livraison,
                    meth_payement: formData.meth_payement
                }
            });
            setTimeout(() => {
                setIsLoading(false);
                navigate('/MesCommandes');
            }, 1000);
        } catch (error) {
            setIsLoading(false);
            console.log(error);
        }
        console.log(formData);
    };

    /************************************************************ */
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

    const [divVisible, setDivVisible] = useState(false);

    const handleFieldClick = () => {
        setDivVisible(true);
    };












    const orderDetails = {
        totalAmount: totalPrice, // Replace with the actual total price of the order
        // Add any other order details needed by Chargili
      };
      
      const userInfo = {
        firstName: authState.prenom,
        lastName: authState.nom,
        email: authState.email,
        // Add any other user information needed by Chargili
      };
      
      const data = {
        orderDetails,
        userInfo,
      };


      const initiateChargiliPayment = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/initiate-chargili-payment', data);
            console.log(response);
            // Open the Chargili payment page in a new window
            window.open(response.data.checkout_url, '_blank');
        } catch (error) {
            console.error('Error initiating payment:', error);
            // Handle error appropriately
        }
    }

































    return (
        <>
            <Header />
            <div className="box-commander">
    <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        onSubmit={saveChanges}
    >
        {({ errors, touched, isValidating, values, setFieldValue }) => (
            <Form action="">
                <nav className="section-commander">
                    <h3>1- Address Verification & Personal Information
                        <span>
                            <FontAwesomeIcon icon={check1 ? faCircleCheckR : faCircleCheckS} />
                        </span>
                    </h3><br />
                    <hr /><br />
                    <div className="sous-box-commander comm1">
                        <div className="input-commande">
                            <label htmlFor="name">Name:</label><br />
                            <Field type="text" id="name" name="nom" placeholder="Name" readOnly /><br />
                            <label htmlFor="prénom">Surname:</label><br />
                            <Field type="text" name="prenom" placeholder="Surname" readOnly /><br />
                            <label htmlFor="tlf">Phone Number:</label><br />
                            <Field type="text" value="+213" readOnly style={{ width: '60px', padding: '0.5rem', marginBottom: '0px', marginRight: "3px" }} />
                            <Field type="text" name="numtel" placeholder="00 00 00 00 00" style={{ marginLeft: 0, width: 'calc(80% - 63px)' }} readOnly /><br />
                            <label htmlFor="name">Your Address:</label><br />
                            <Field type="text" id="name" name="adress" placeholder="Address" readOnly /><br />
                            <br />
                            <label htmlFor="adr">Delivery Address *:</label><br />
                            <Field as="textarea" name="adr_livraison" placeholder="City " required /><br />
                        </div>
                    </div>
                    <div className="btn-of-formulaire-commander bttn1">
                        <button type="button"><Link to={'/Panier'}>Back to Cart</Link> </button>
                        <button className="next-section1" type="button">Proceed to Delivery</button>
                    </div>
                </nav>
                <nav className="section-commander">
                    <h3>2- Delivery Methods
                        <span>
                            <FontAwesomeIcon icon={check2 ? faCircleCheckR : faCircleCheckS} className='check2' />
                        </span>
                    </h3>
                    <br />
                    <hr /><br />
                    <div className="sous-box-commander comm2">
                        <div className="radio" style={{ display: "block" }}>
                            <Field type="radio" name="meth_livraison" id="METH1" value="home delivery" style={{}} required />
                            <label htmlFor="METH1" className="label1">Home Delivery</label><br />
                            <Field type="radio" name="meth_livraison" id="METH2" value="store pickup" style={{}} required />
                            <label htmlFor="METH2" className="label1">Store Pickup</label>
                        </div>
                    </div>
                    <div className="btn-of-formulaire-commander bttn2" style={{ display: 'none' }}>
                        <button type="button" className="previous-section2">Back</button>
                        <button className="next-section2" type="button">Proceed to Payment</button>
                    </div>
                </nav>
                <nav className="section-commander">
                    <h3>3- Payment Methods
                        <span>
                            <FontAwesomeIcon icon={faCircleCheckR} />
                        </span>
                    </h3>
                    <br />
                    <hr /><br />
                    <div className="sous-box-commander comm3">
    <div className="radio" style={{ display: "block" }}>
        <Field type="radio" name="meth_payement" id="METH1" value="cash on delivery" required />
        <label htmlFor="METH1" className="label1" style={{ float: "none" }}>Cash on Delivery</label><br />
       
    </div>
</div>
                    <div className="btn-of-formulaire-commander bttn3" style={{ display: 'none' }}>
                        <button type="button" className="previous-section3">Back to Delivery</button>
                        <button type="submit">Order</button>
                    </div>
                </nav>
            </Form>


        )}
    </Formik>
</div>

        </>
    )
}
