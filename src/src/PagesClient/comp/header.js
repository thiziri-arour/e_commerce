import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../helpers/AuthContext';
import '../../cssfiles/font-family.css';
import '../../cssfiles/styleClient.css';
import '../../cssfiles/Responsive.css';
import logo from '../../img/logo.png';
import axios from 'axios'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUser, faHeart, faSearch, faCircleUser, faShoppingCart, faCircleQuestion, faClockRotateLeft, faEnvelope, faBaby, faBabyCarriage, faBars, faTshirt, faTv, faGem, faCouch, faMobileAlt, faDesktop, faCircleChevronDown, faGear, faRightFromBracket, faGamepad,
    faDumbbell, faAppleWhole, faCar, faHome, faStore, faAddressBook
} from '@fortawesome/free-solid-svg-icons';


export default function Header() {
    const [categoriesDisplay, setCategoriesDisplay] = useState(true);
    const [displayCompte, setDisplayCompte] = useState(false);
    const listCompteRef = useRef(null);
    const handleCategoriesClick = () => {
        setCategoriesDisplay(!categoriesDisplay);
    };
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setCategoriesDisplay(true);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        function handleClickOutside(event) {
            if (listCompteRef.current && !listCompteRef.current.contains(event.target)) {
                setDisplayCompte(false);
            }
        }

        document.addEventListener("click", handleClickOutside);
        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [listCompteRef]);



    const handleCategorieClick = (event) => {
        const categories = document.querySelectorAll("#categories .categorie");
        categories.forEach(categorie => {
            categorie.classList.remove("active");
        });
        const parentDiv = event.target.closest('.categorie');
        parentDiv.classList.add('active');
    };



    const { authState, setAuthState } = useContext(AuthContext);
    const [show, setShow] = useState(false);

    const logout = () => {
        localStorage.removeItem("accessToken");
        setAuthState({
            status: false,
            id: null,
            nom_utilisateur: "",
            email: "",
            numtel: "",
            role: "",
            nom: "",
            prenom: "",
            sexe: "",
            ville: "",
            adress: ""
        });
        setShow(false);
    }

    const dropdownToggle = () => {
        if (!show) {
            setShow(true);
        } else {
            setShow(false);
        }
    }

    const navigate = useNavigate();
    useEffect(() => {
        const image = document.querySelector(".logo-site")
        image.addEventListener("click", function () {
            navigate("#");
        });
    }, []);
    const navigat1 = useNavigate();
    useEffect(() => {
        const image = document.querySelector("#btn-search")
        image.addEventListener("click", function () {
            navigate("/Chercher");
        });
    }, []);
    // chercher
    const [searchQuery, setSearchQuery] = useState('');
    const handleChange = (event) => {
        setSearchQuery(event.target.value);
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
    const iconMapping = {
        faUser, faHeart, faSearch, faCircleUser, faShoppingCart, faCircleQuestion, faClockRotateLeft, faEnvelope, faBars, faTshirt, faTv, faGem, faCouch, faMobileAlt, faDesktop, faCircleChevronDown, faGear, faRightFromBracket, faBaby
        , faBabyCarriage, faGamepad, faDumbbell, faAppleWhole, faCar
    };
    return (
       
        <div className="header-container">
            <header>
                <nav id="header-client">
                  
                    

                   
                    <img src={logo} alt="" className="logo-site"  style={{marginRight: '100px'}} />
                 
                  
                    <div id="links">




                   
                    <div className="homeicons" id="home" onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>
                    <FontAwesomeIcon icon={faHome} className='iconlink' />
                    <p style={{color:"black"}}>Home</p>
                 </div>

                  <div className="homeicons" onClick={() => navigate("/shop")} style={{ cursor: 'pointer'}}>
                    <FontAwesomeIcon icon={faStore} className='iconlink' />
                    <p style={{color:"black"}}>shops</p>
                     </div>

                 <div className="homeicons" onClick={() => navigate("/contactus")} style={{ cursor: 'pointer' }}>
                    <FontAwesomeIcon icon={faAddressBook} className='iconlink' />
                    <p style={{color:"black"}}>contact us</p>
                 </div>

                              

                        
                       
                           
                



                        </div>

                   

                   









                    <form id="search" style={{marginLeft: '50px'}}>
                        <input type="search" id="site-search" placeholder="looking for something!!" name="" value={searchQuery}
                            onChange={handleChange} />
                        <Link to={`/Chercher/${searchQuery}`} type="submit" id="btn-search"><FontAwesomeIcon icon={faSearch} className='iconfasearch' /></Link>
                    </form>
                    <div id="links">
                        <div className="link">
                            <div>
                                <a href='#'><FontAwesomeIcon icon={faUser} className='iconlink' onClick={(event) => {
                                    event.stopPropagation();
                                    setDisplayCompte(!displayCompte);
                                    dropdownToggle();
                                }} />
                                    <p></p>
                                </a>
                                <div id="listeCompte" ref={listCompteRef} style={{ display: displayCompte ? 'block' : 'none' }}>
                                    {/* Profile icon dropdown content */}
                                    {show &&
                                        <div className='dropdown-content'>
                                            {authState.status ?
                                                <div>
                                                    <div className="listeCompte">
                                                        <Link to="/MesCommandes" href="#">
                                                            <FontAwesomeIcon icon={faClockRotateLeft} className='iconlink iconcompte' />
                                                            <p>My orders</p>
                                                        </Link>
                                                    </div>

                                                   

                                                    <div className="listeCompte">
                                                        <Link to="/chat">
                                                            <FontAwesomeIcon icon={faEnvelope} className='iconlink' />
                                                            <p>Chat</p>
                                                        </Link>
                                                    </div>






                                                    <div className="listeCompte">
                                                        <Link to='/ModifierProfile'><FontAwesomeIcon icon={faGear} className='iconlink iconcompte' /><p>Settings</p></Link>
                                                        <hr className='my-0' />
                                                        <Link to="/" onClick={logout} ><FontAwesomeIcon icon={faRightFromBracket} className='iconlink iconcompte' /><p>sign out</p></Link>
                                                    </div>
                                                </div> :
                                                <div className="listeCompte">
                                                    <Link to="/CreerCompte">
                                                        <FontAwesomeIcon icon={faCircleUser} className='iconlink iconcompte' />
                                                        <p>sign up</p>
                                                    </Link>
                                                    <Link to="/Login">
                                                        <FontAwesomeIcon icon={faCircleUser} className='iconlink iconcompte' />
                                                        <p>sign in</p>
                                                    </Link>
                                                </div>
                                            }
                                        </div>
                                    }

                                </div>
                            </div>
                        </div>
                        <div className="link" style={{ display: 'none' }}>
                            {authState.status === false ? (
                                <a href="#"
                                    onClick={() => {
                                        window.alert("Tu dois te connecter pour accéder à votre liste de favoris.");
                                    }}
                                >
                                    <FontAwesomeIcon icon={faHeart} className="iconlink" />
                                    <p>favorites</p>
                                </a>
                            ) : (
                                <Link to="/Favoris">
                                    <FontAwesomeIcon icon={faHeart} className="iconlink" />
                                    <p>favorites</p>
                                </Link>
                            )}
                        </div>
                        <div className="link">
                            {authState.status === false ? (
                                <a href="#"
                                    onClick={() => {
                                        window.alert("you need to log in");
                                    }}
                                >
                                    <FontAwesomeIcon icon={faShoppingCart} className="iconlink" />
                                    <p>cart</p>
                                </a>
                            ) : (
                                <Link to="/Panier">
                                    <FontAwesomeIcon icon={faShoppingCart} className="iconlink" />
                                    <p> </p>
                                </Link>
                            )}

                        </div>
                    </div>
                </nav>
                <span id="bars" onClick={handleCategoriesClick}><FontAwesomeIcon className='iconfabars' /></span>
                <div id="categories" style={{ display: categoriesDisplay ? "none" : "none" }}>
                    {
                        categories.map((categorie, index) => (
                            <Link to={`/Chercher/${categorie.nom}`} className="categorie" onClick={handleCategorieClick}>
                                <FontAwesomeIcon icon={iconMapping[categorie.icon]} className='iconcate' />
                                <span>{categorie.nom}</span>
                            </Link>
                        ))
                    }
                    
                </div>
            </header>
            </div>
    )
}