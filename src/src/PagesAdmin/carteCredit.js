import React from 'react'
import axios from 'axios'
import { useState, useEffect } from "react";
import HeaderAdmin from './comp/headerAdmin';
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faCirclePlus } from "@fortawesome/free-solid-svg-icons";
import { Field, Form, Formik } from 'formik';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import AccountService from '../services/AccountService';

export default function Categorie() {

    const { authState } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);



    //catégorie active par défaut
    useEffect(() => {
        const elements = document.querySelectorAll(".element");
        elements[2].classList.add("active");
    }, []);
    useEffect(() => {
        let par = document.querySelectorAll(".sousBoxCat div");
        par.forEach(element => {
            element.onclick = function () {
                par.forEach(elemen => elemen.classList.remove("active"));
                this.classList.add("active");
            };
        });
        par[0].classList.add("active");
    }, []);
    // formlaire
    const [showForm, setShowForm] = useState(false);

    const handleAjouterClick = () => {
        setShowForm(true);
    };


    const [EditForm, setEditForm] = useState(false);
    const handleCloseClick = () => {
        setShowForm(false);
    };
    //add in backend
    let navigate = useNavigate()
    const [categorie, setcategorie] = useState({
        num_carte: '',
        credit: ""
    })
    const { num_carte, credit } = categorie
    const onInputChange = (e) => (
        e.preventDefault(),
        setcategorie({ ...categorie, [e.target.name]: e.target.value })
    )
    const [message, setMessage] = useState("");
    const SubmitCategorie = async (e) => {
        e.preventDefault();


        // Validate the form field manually
        const numCarte = e.target.elements.num_carte.value;
        const validationError = await validateCarte(numCarte);
        if (validationError) {
            window.alert(validationError);
            return;
        }
        try {
            await axios.post("http://localhost:8080/carteAdd", categorie);
            setShowForm(false);
            setMessage("Carte ajoutée avec succès!");
            setTimeout(() => {
                navigate('/CarteCredit');
            }, 1000);
        } catch (error) {
            setMessage("Échec de l'ajout de la carte.");
        }
        setTimeout(() => {
            setMessage("");
            loadCategories();
        }, 1000);

    };
    //liste des categories
    const [categories, setCategories] = useState([])
    useEffect(() => {
        loadCategories();
    }, [])
    const loadCategories = async () => {
        const result = await axios.get("http://localhost:8080/cartes");
        setCategories(result.data);
    };
    //edit
    const handleCloseModifier = () => {
        setEditForm(false);
    };
    const [selectedCategory, setSelectedCategory] = useState(null);

    const handleModifierClick = (index) => {
        setSelectedCategory(index);
        setEditForm(true);
        console.log(index)
    };
    const handleModifierSubmit = async (e) => {
        e.preventDefault();
        const num_carte = e.target.elements.num_carte.value;
        const credit = e.target.elements.credit.value;
        try {

            await axios.put(`http://localhost:8080/carte/${selectedCategory.num_carte}`, {
                num_carte,
                credit,
            });
            console.log("iiiiiiiiiiiiiiiiii" + num_carte + "iii" + credit)
            setEditForm(false);
            setSelectedCategory(null);
            setMessage("Carte modifiée avec succès!");
        } catch (error) {
            setMessage("Échec de la modification de la carte.");
        }
        setTimeout(() => {
            setMessage("");
            loadCategories();
        }, 1000);
    };
    //supprimer
    const { id } = useParams();
    const deleteCategorie = async (id) => {
        const confirmed = window.confirm('Voulez-vous vraiment supprimer cette carte?');
        if (confirmed) {
            await axios.delete(`http://localhost:8080/carte/${id}`);
            loadCategories();
        }
    }
    //changer categorie et sous categorie
    const [showCategorie, setShowCategorie] = useState(true);

    const handleCategorieClick = () => {
        setShowCategorie(true);
    }


    const [showFormSouCat, setshowFormSouCat] = useState(false);

    const handleAjouterSousClick = () => {
        setshowFormSouCat(true);
    };


    const validateCarte = async (value) => {
        let error;

        // Validate the number of digits
        if (value.length !== 16) {
            error = 'Numéro de carte invalide. Veuillez saisir un numéro de carte à 16 chiffres.';
            return error;
        }

        // Check uniqueness using an API call
        try {

            const response = await axios.get(`http://localhost:8080/carte/${value}`);

            if (response.data) {
                error = 'Ce numéro de carte existe déjà.';
            }
        } catch (error) {
            // Handle error if the API call fails
            // You can set a default error message or handle it differently
            console.error(error);
            error = 'Une erreur s\'est produite lors de la validation.';
        }

        return error;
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

            <HeaderAdmin />
            <div class="header-container">

            <div className='boxCategorie'>

                <div className='boxCategorieLeft'>
                    <div className='sousBoxCat'>
                        <div onClick={handleCategorieClick}>
                            <p>Liste du Catres crédit</p>
                        </div>

                    </div>
                </div>
                <div className='boxCategorieRight'>
                    <div id='categorie' style={{ display: showCategorie ? 'block' : 'none' }}>
                        <h1><center>Carte de crédit</center></h1>
                        <div id='ajouter' >
                            <FontAwesomeIcon icon={faCirclePlus} className='icon-plus' onClick={handleAjouterClick} />
                            <button onClick={handleAjouterClick} >Ajouter une carte de crédit</button>
                        </div>
                        {showForm && (
                            <form className='formBox' onSubmit={(e) => SubmitCategorie(e)}>
                                <button type='button' id='close' onClick={handleCloseClick}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='categorie'>Carte de crédit :</label>
                                    <input type='number' id='categorie' name='num_carte' value={num_carte} onChange={(e) => onInputChange(e)} required />
                                </div>
                                <div className='formContainer'>
                                    <label htmlFor='icone'>Credit :</label>
                                    <input type='number' id='icone' name='credit' value={credit} onChange={(e) => onInputChange(e)} required />
                                </div>
                                <button type='submit' id='ajouterbtn'>Ajouter</button>
                            </form>
                        )}
                        {EditForm && (
                            <form className='formBox' onSubmit={handleModifierSubmit}>
                                <button type='button' id='close' onClick={handleCloseModifier}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='categorie'>Num Carte :</label>
                                    <input type='number' id='categorie' name='num_carte' value={selectedCategory.num_carte} onChange={(e) =>
                                        setSelectedCategory({
                                            ...selectedCategory,
                                            num_carte: e.target.value,
                                        })
                                    } />                         </div>
                                <div className='formContainer'>
                                    <label htmlFor='icone'>Crédit :</label>
                                    <input type='number' id='icone' name='credit' value={selectedCategory.credit} onChange={(e) =>
                                        setSelectedCategory({
                                            ...selectedCategory,
                                            credit: e.target.value,
                                        })
                                    } />                            </div>
                                <button type='submit' id='ajouterbtn'>Modifier</button>
                            </form>
                        )}
                        {message && <center>{message}</center>}
                        <table>
                            <thead>
                                <tr>
                                    <th>Num carte</th>
                                    <th>Crédit</th>
                                    <th colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    categories.map((categorie, index) => (
                                        <tr key={index}>
                                            <td>{categorie.num_carte}</td>
                                            <td>{categorie.credit}</td>
                                            <td><button onClick={() => handleModifierClick(categorie)} >Modifier</button></td>
                                            <td style={{ padding: "1rem", display: "Block" }} ><button onClick={() => deleteCategorie(categorie.num_carte)}>Supprimer</button></td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>

                </div>
                
            </div >

            </div>

        </>
    )
}
