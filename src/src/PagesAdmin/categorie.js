import React from 'react'
import axios from 'axios'
import { useState, useEffect } from "react";
import HeaderAdmin from './comp/headerAdmin';
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faCirclePlus } from "@fortawesome/free-solid-svg-icons";
import {
    faUser, faHeart, faSearch, faCircleUser, faShoppingCart, faCircleQuestion, faClockRotateLeft, faEnvelope, faBaby, faBabyCarriage, faBars, faTshirt, faTv, faGem, faCouch, faMobileAlt, faDesktop, faCircleChevronDown, faGear, faRightFromBracket, faGamepad,
    faDumbbell, faAppleWhole, faCar
} from '@fortawesome/free-solid-svg-icons';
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
        elements[3].classList.add("active");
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
        nom: '',
        icon: ""
    })
    const { nom, icon } = categorie
    const onInputChange = (e) => (
        e.preventDefault(),
        setcategorie({ ...categorie, [e.target.name]: e.target.value })
    )
  
    const [message, setMessage] = useState("");
   
    const SubmitCategorie = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8080/categorieAdd", categorie);
            setShowForm(false);
            setMessage("Catégorie ajoutée avec succès!");
            setTimeout(() => {
                navigate('/Categorie');
            }, 1000);
        } catch (error) {
            setMessage("Échec de l'ajout de la catégorie.");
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
        const result = await axios.get("http://localhost:8080/categories");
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
        const nom = e.target.elements.nom.value;
        const icon = e.target.elements.icon.value;
        try {
            await axios.put(`http://localhost:8080/categorie/${selectedCategory.id_cat}`, {
                nom,
                icon,
            });
            setEditForm(false);
            setSelectedCategory(null);
            setMessage("Catégorie modifiée avec succès!");
        } catch (error) {
            setMessage("Échec de la modification de la catégorie.");
        }
        setTimeout(() => {
            setMessage("");
            loadCategories();
        }, 1000);
    };

    //supprimer
    const { id_cat } = useParams();
    const deleteCategorie = async (id_cat) => {
        const confirmed = window.confirm('Voulez-vous vraiment supprimer cette catégorie?');
        if (confirmed) {
            await axios.delete(`http://localhost:8080/categorie/${id_cat}`);
            loadCategories();
        }
    }
    //changer categorie et sous categorie
    const [showCategorie, setShowCategorie] = useState(true);

    const handleCategorieClick = () => {
        setShowCategorie(true);
    }

    const handleSousCategorieClick = () => {
        setShowCategorie(false);
    }
    //////////////////////////////////////////////////sous categorie
    const [showFormSouCat, setshowFormSouCat] = useState(false);

    const handleAjouterSousClick = () => {
        setshowFormSouCat(true);
    };

    //ajouter sous categorie
    let navigate2 = useNavigate()
    const [sousCategorie, setsousCategorie] = useState({
        categorie: {
            id_cat: "",
        },
        nomSousCat: ""
    })

    const { cat, nomSousCat } = sousCategorie
    const onInputChangeSous = (e) => {
        setsousCategorie({ ...sousCategorie, [e.target.name]: e.target.value })
    }
    const onInputChangeCategorie = (e) => {
        const selectedCategoryId = e.target.value;


        setsousCategorie({
            ...sousCategorie,
            categorie: { id_cat: selectedCategoryId },
        });
    };
    const handleCloseSousClick = () => {
        setshowFormSouCat(false);
    };
    const SubmitSouCategorie = async (e) => {
        e.preventDefault();
        console.log(sousCategorie)
        try {
            await axios.post("http://localhost:8080/sousCategorieAdd", sousCategorie);
            setshowFormSouCat(false);
            setMessage("Sous Catégorie ajoutée avec succès!");
            setTimeout(() => {
                navigate2('/Categorie');
            }, 1000);
        } catch (error) {
            setMessage("Échec de l'ajout de la sous catégorie.");
        }
        setTimeout(() => {
            setMessage("");

        }, 1000);
        loadSouscategorie();

    };
    // //liste de sous cat
    const [souscategorie, setsouscategorie] = useState([])
    useEffect(() => {
        loadSouscategorie();
    }, [])
    const loadSouscategorie = async () => {
        const result = await axios.get("http://localhost:8080/sousCategories");
        setsouscategorie(result.data);
    };
    // modifier sous cat

    const [EditFormSouCat, setEditFormSouCat] = useState(false);

    const handleCloseSousModifier = () => {
        setEditFormSouCat(false);
    };

    const [selectedSousCategory, setSelectedSousCategory] = useState(null);
    const handleModifierSousClick = (index) => {
        setSelectedSousCategory(souscategorie[index]);
        setEditFormSouCat(true);
    };
    const handleModifierSousSubmit = async (e) => {
        e.preventDefault();
        const categorieId = e.target.elements.categorieSelect.value;
        const nomSousCat = e.target.elements.nomSousCat.value;
        const souscat = souscategorie[selectedSousCategory];
        console.log("categorieId is   " + categorieId)
        console.log("nomSousCat is     " + nomSousCat)
        try {
            await axios.put(`http://localhost:8080/sousCategorie/${selectedSousCategory.idSousCat}`, {
                categorie: { id_cat: categorieId },
                nomSousCat,
            });
            setEditFormSouCat(false);
            setSelectedSousCategory(null);
            setMessage("Sous Catégorie modifiée avec succès!");
        } catch (error) {
            setMessage("Échec de la modification de la catégorie.");
        }
        setTimeout(() => {
            setMessage("");
            loadSouscategorie();
        }, 1000);
    };
    // supprimer sous categories
    const { idSousCat } = useParams();
    const deleteSousCategorie = async (idSousCat) => {
        const confirmed = window.confirm('Voulez-vous vraiment supprimer cette sous catégorie?');
        if (confirmed) {
            await axios.delete(`http://localhost:8080/sousCategorie/${idSousCat}`);
            loadSouscategorie();
        }
    }
    //
    const iconMapping = {
        faUser, faHeart, faSearch, faCircleUser, faShoppingCart, faCircleQuestion, faClockRotateLeft, faEnvelope, faBars, faTshirt, faTv, faGem, faCouch, faMobileAlt, faDesktop, faCircleChevronDown, faGear, faRightFromBracket, faBaby
        , faBabyCarriage, faGamepad, faDumbbell, faAppleWhole, faCar
    };
    //
    // const iconOptions = [
    //     { value: "faUser", label: "User" },
    //     { value: "faHeart", label: "Heart" },
    //     // Add more icon options as needed
    // ];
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
            <div className='boxCategorie'>




                <div className='boxCategorieLeft'>
                    <div className='sousBoxCat'>
                        <div onClick={handleCategorieClick}>
                        <p>Categories List</p>  
                        </div>
                        <div onClick={handleSousCategorieClick}>
                            <p>Liste of subcategories</p>
                        </div>
                    </div>
                </div>






                <div className='boxCategorieRight'>
                    <div id='categorie' style={{ display: showCategorie ? 'block' : 'none' }}>




                        <h1 style={{color:"black"}}><center>Category</center></h1>
                        <div id='ajouter' >
                            <FontAwesomeIcon icon={faCirclePlus} className='icon-plus' onClick={handleAjouterClick} />
                            <button onClick={handleAjouterClick} >Ajouter une catégorie</button>
                        </div>
                        {showForm && (
                            <form className='formBox' onSubmit={(e) => SubmitCategorie(e)}>
                                <button type='button' id='close' onClick={handleCloseClick}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='categorie'>Catégorie :</label>
                                    <input type='text' id='categorie' name='nom' value={nom} onChange={(e) => onInputChange(e)} />
                                </div>
                                <div className='formContainer'>
                                    <label htmlFor='icone'>Icone :</label>
                                    <input type='text' id='icone' name='icon' value={icon} onChange={(e) => onInputChange(e)} />
                                    {/* <select id='icone' name='icon' value={icon} onChange={(e) => onInputChange(e)}>
                                        <option value="">Select an icon</option>
                                        {iconOptions.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select> */}
                                </div>
                                <button type='submit' id='ajouterbtn'>add</button>
                            </form>
                        )}
                        {EditForm && (
                            <form className='formBox' onSubmit={handleModifierSubmit}>
                                <button type='button' id='close' onClick={handleCloseModifier}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='categorie'>Category :</label>
                                    <input
                                        type='text'
                                        id='categorie'
                                        name='nom'
                                        value={selectedCategory.nom}
                                        onChange={(e) =>
                                            setSelectedCategory({
                                                ...selectedCategory,
                                                nom: e.target.value,
                                            })
                                        }
                                    />                            </div>
                                <div className='formContainer'>
                                    <label htmlFor='icone'>Icone :</label>
                                    <input
                                        type='text'
                                        id='icone'
                                        name='icon'
                                        value={selectedCategory.icon}
                                        onChange={(e) =>
                                            setSelectedCategory({
                                                ...selectedCategory,
                                                icon: e.target.value,
                                            })
                                        }
                                    />                            </div>
                                <button type='submit' id='ajouterbtn'>update</button>
                            </form>
                        )}
                        {message && <center>{message}</center>}
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Icon</th>
                                    <th>Catégorie</th>
                                    <th colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    categories.map((categorie, index) => (
                                        <tr key={index}>
                                            <td key={index}>{index + 1}</td>
                                            <td>  <FontAwesomeIcon icon={iconMapping[categorie.icon]} className='iconCat' /></td>
                                            <td>{categorie.nom}</td>
                                            <td><button onClick={() => handleModifierClick(categorie)} >update</button></td>
                                            <td style={{ padding: "1rem", display: "Block" }} ><button onClick={() => deleteCategorie(categorie.id_cat)}>delete</button></td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>





                    <div id='sous_categorie' style={{ display: showCategorie ? 'none' : 'block' }}>
                        <h1><center style={{color:"black"}}>subcategories</center></h1>
                        <div id='ajouter' >
                            <FontAwesomeIcon icon={faCirclePlus} className='icon-plus'
                                onClick={handleAjouterSousClick}
                            />
                            <button
                                onClick={handleAjouterSousClick}
                            >add </button>
                        </div>
                        {showFormSouCat && (
                            <form className='formBox' onSubmit={(e) => SubmitSouCategorie(e)}>
                                <button type='button' id='close' onClick={handleCloseSousClick}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='sous_categorie'>subcategories:</label>
                                    <input type='text' id='sous_categorie' name='nomSousCat' value={nomSousCat} onChange={(e) => onInputChangeSous(e)} />
                                </div>
                                <div className='formContainer'>
                                    <label htmlFor='Categorie'>Category</label>
                                    <select id='Categorie' onChange={(e) => onInputChangeCategorie(e)} value={categorie.id_cat}>
                                        <option value="">select a category</option>
                                        {
                                            categories.map((categorie, index) => (
                                                <option key={index} value={categorie.id_cat}>{categorie.nom}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                                <button type='submit' id='ajouterbtn'>add</button>
                            </form>
                        )}
                        {EditFormSouCat && (
                            <form className='formBox' onSubmit={handleModifierSousSubmit}>
                                <button type='button' id='close' onClick={handleCloseSousModifier}>
                                    <FontAwesomeIcon icon={faTimes} />
                                </button>
                                <div className='formContainer'>
                                    <label htmlFor='sousCategorie'>subcategories</label>
                                    <input
                                        type='text'
                                        id='categorie'
                                        name='nomSousCat'
                                        value={selectedSousCategory.nomSousCat}
                                        onChange={(e) =>
                                            setSelectedSousCategory({
                                                ...selectedSousCategory,
                                                nomSousCat: e.target.value,
                                            })
                                        }
                                    />                            </div>
                                <div className='formContainer'>
                                    <label htmlFor='categorie'>Categorie</label>
                                    <select id='categorieSelect' nom="categorieSelect" onChange={(e) => onInputChangeCategorie(e)} >
                                        {
                                            categories.map((categorie, index) => (
                                                <option key={index} value={categorie.id_cat} selected={selectedSousCategory.categorie.id_cat === categorie.id_cat}>{categorie.nom}</option>
                                            ))
                                        }
                                    </select>                           </div>
                                <button type='submit' id='ajouterbtn'>update</button>
                            </form>
                        )}
                        {message && <center>{message}</center>}
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Sous Catégorie</th>
                                    <th>Catégorie</th>
                                    <th colSpan="2">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    souscategorie.map((Souscategorie, index) => (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{Souscategorie.nomSousCat}</td>
                                            <td>{Souscategorie.categorie.nom}</td>
                                            <td>
                                                <button onClick={() => handleModifierSousClick(index)}>update</button>
                                            </td>
                                            <td style={{ padding: "1rem", display: "Block" }}>
                                                <button onClick={() => deleteSousCategorie(Souscategorie.idSousCat)}>delete</button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>

                </div>
            </div >
        </>
    )
}
