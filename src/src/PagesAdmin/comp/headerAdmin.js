import React, { useEffect } from "react";
import { useState, useContext } from 'react';
import { AuthContext } from '../../helpers/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faStore, faXmark, faBars, faSignOutAlt, faGear } from '@fortawesome/free-solid-svg-icons';
import '../../cssfiles/font-family.css';
import '../../cssfiles/styleAdmin.css';
import '../../cssfiles/Responsive.css';
import logo from '../../img/logo.png';
import { useNavigate, Link } from 'react-router-dom';


export default function HeaderAdmin() {
    useEffect(() => {
        const elements = document.querySelectorAll("#elements .element");
        elements.forEach(element => {
            element.onclick = function () {
                elements.forEach(elemen => elemen.classList.remove("active"));
                this.classList.add("active");
            };
        });
    }, []);



    const navigate = useNavigate();
    const [showParametres, setShowParametres] = useState(false);
    const { authState, setAuthState } = useContext(AuthContext);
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

    }

    const handleClick = (path) => {
      
            navigate(path);
       
    }



    return (
        <>
            <header>
                <nav id="header-admin">
                    <img src={logo} alt="" className="logo-site"  />
                    <div id="elements">
                        
                    <div className="element">
                        <Link to={"/GererReclamation"} style={{ textDecoration: 'none' }}><p>Réclamations</p> </Link>
                    </div>
                    <div className="element">
                        <Link to={"/ComptesUtilisateur"} style={{ textDecoration: 'none' }}><p>users</p></Link>
                    </div>
                    
                    <div className="element" >
                        <Link to={"/Categorie"} style={{ textDecoration: 'none' }}><p>Categories</p></Link>
                    </div>
                    <div className="element">
                        
                        <Link to={"/gamification"} style={{ textDecoration: 'none' }}><p>gamification</p></Link>

                    </div>

                    <div className="element">
                        
                        <Link to={"/StatistiquesDeAdmin"} style={{ textDecoration: 'none' }}><p>statistiques</p></Link>

                    </div>
                    <div className="link-admin">
                        <a onClick={() => setShowParametres(!showParametres)}>
                            <FontAwesomeIcon icon={faUser} className="icon-admin" />
                            <p> </p>
                            {showParametres && (
                                <div className="listeCompte logout-btn" >


                                    <Link to="/" onClick={logout} ><FontAwesomeIcon icon={faSignOutAlt} className='iconlink iconcompte icon-admin' /><p>Logout</p></Link>

                                </div>
                            )
                            }

                        </a>



                    </div>



                    <div className="element">
                        <Link to={'/account/settingsAdmin'} style={{ textDecoration: 'none' }}><p></p></Link>
                    </div>
                </div>
                  
                </nav>
              
            </header>
        </>
    )
}
