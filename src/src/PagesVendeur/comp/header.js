import React from 'react'
import { AuthContext } from '../../helpers/AuthContext';
import { useState, useEffect, useContext } from 'react';
import '../../cssfiles/Responsive.css';
import '../../cssfiles/styleMagasin.css';
import logo from '../../img/logo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStore, faXmark, faBars, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

export default function HeaderVendeur() {
    const [bars, setbars] = useState(true);

    const handlebars = () => {
        setbars(!bars);
    };
    useEffect(() => {
        let elements = document.querySelectorAll("#elemMags .elemMag");

        elements.forEach(element => {
            element.onclick = function () {
                elements.forEach(elemen => elemen.classList.remove("active"));
                this.classList.add("active");
            };
        });

        let menu = document.querySelector('#menu-bar');
        menu.addEventListener('click', toggleNavbar);

        return () => {
            menu.removeEventListener('click', toggleNavbar);
        }
    }, []);

    function toggleNavbar() {
        let menu = document.querySelector('#menu-bar');
        let navbar = document.querySelector('#elemMags');
        menu.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    }
    //
    const navigate = useNavigate();
    const [showLogout, setShowLogout] = useState(false);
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
        navigate("/");

    }
    //go to the magasin from logo
    const logoo = () => {
        navigate("/MonMagasin")
        
    }



    const handleClick = (path) => {
        if (path === '/chatRoom') {
            // navigate(`${path}/${authState.id}`);
            navigate(path);
        } else {
          if ([ "/GererProduits"].includes(path) && authState.role === "gestionnaireMagasin") {
            alert("this functions are for artisans only");
          } else {
            navigate(path);
          }
        }
      };
      






      return (
        <header>
            <nav id="header-vendeur">
                <img src={logo} alt="logo" id="logo" onClick={logoo} />
                <div id="elemMags">
                    <FontAwesomeIcon icon={bars ? faBars : faXmark} onClick={handlebars} id="menu-bar" />
                    <div className="elemMag" >
                        <Link to="/MonMagasin" style={{ textDecoration: 'none' }}><p>Home</p></Link>
                    </div>
                    <div className="element">
                        <div style={{ cursor: 'pointer' }} onClick={() => handleClick("/GererProduits")}><p>products</p></div>
                    </div>
                    <div className="elemMag">
                        <Link to="/Commandes" style={{ textDecoration: 'none' }}><p>orders</p></Link>
                    </div>
                    <div className="elemMag">
                        <div style={{ cursor: 'pointer' }} onClick={() => handleClick("/chatRoom")}><p>ChatRoom</p></div>
                    </div>
                   
                </div>
                <div className="link-vendeur">
  <div onClick={() => setShowLogout(!showLogout)}>
    <FontAwesomeIcon icon={faStore} className="storicon" />
    <p> </p>
  </div>
  {showLogout && (
    <div className="dropdown-content">
      <div className="listeCompte logout-btn" onClick={logout}>
        <a href="#">
          <FontAwesomeIcon icon={faSignOutAlt} className="iconlink iconcompte" />
          <p>Logout</p>
        </a>
      </div>
    </div>
  )}
</div>
            </nav>
        </header>
    )
}
