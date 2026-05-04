import React from 'react';
import { useState, useEffect } from "react";
import axios from 'axios';
import HeaderAdmin from './comp/headerAdmin';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBan, faLockOpen, faTrashAlt, faCirclePlus, faSearch, faAngleDown, faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../helpers/AuthContext';
import AccountService from '../services/AccountService';
import { useNavigate } from 'react-router';

export default function GererMagasinAdmin() {




    const [filteredUtilisateurs, setFilteredUtilisateurs] = useState([]);
    const [filtre, setFiltre] = useState("Tous les comptes");
    const [searchQuery, setSearchQuery] = useState('');
    const [showChangeRole, setShowChangeRole] = useState(false);

    // const handleChangeFiltre = (event) => {
    //     setFiltre(event.target.value);

    //     if (event.target.value === "Tous les comptes") {
    //         setFilteredUtilisateurs(utilisateurs);
    //     } else if (event.target.value === "Admin") {
    //         const filteredUsers = utilisateurs.filter(user => user.role === "admin" || user.role === "sousAdmin");
    //         setFilteredUtilisateurs(filteredUsers);
    //     } else if (event.target.value === "Venduer") {
    //         const filteredUsers = utilisateurs.filter(user => user.role === "proprietaireMagasin" || user.role === "gestionnaireMagasin");
    //         setFilteredUtilisateurs(filteredUsers);
    //     } else if (event.target.value === "Client") {
    //         const filteredUsers = utilisateurs.filter(user => user.role === "client");
    //         setFilteredUtilisateurs(filteredUsers);
    //     }
    // };

    // const handleSearchQueryChange = (event) => {
    //     setSearchQuery(event.target.value);
    //     filterUsers(event.target.value);
    // };

    // const filterUsers = (query) => {
    //     const filteredUsers = utilisateurs.filter(
    //         (user) =>
    //             user.nom.toLowerCase().includes(query.toLowerCase()) ||
    //             user.prenom.toLowerCase().includes(query.toLowerCase()) ||
    //             user.email.toLowerCase().includes(query.toLowerCase()) ||
    //             user.role.toLowerCase().includes(query.toLowerCase())
    //     );
    //     setFilteredUtilisateurs(filteredUsers);
    // };

    useEffect(() => {
        const elements = document.querySelectorAll(".element");
        elements[4].classList.add("active");
    }, []);

    // liste des magasins
    const [magasins, setMagasins] = useState([]);
    useEffect(() => {
        loadMagasins();
    }, []);

    const loadMagasins = async () => {
        try {
            const result = await axios.get("http://localhost:8080/myMagasin");
            setMagasins(result.data);
            // setFilteredUtilisateurs(result.data);
        } catch (error) {
            console.error('Error loading users:', error);
        }
    };
    console.log("magasins")
    // liste Venduers
    const [vendeurs, setVendeurs] = useState([]);
    useEffect(() => {
        loadVendeurs();
    }, []);

    const loadVendeurs = async () => {
        try {
            const result = await axios.get("http://localhost:8080/magasins");
            setVendeurs(result.data);
            // setFilteredUtilisateurs(result.data);
        } catch (error) {
            console.error('Error loading users:', error);
        }
    };
    console.log(vendeurs)

    console.log("vendeurs")
    //supprimer
    const deleteMagasin = async (idMag) => {
        const confirmed = window.confirm('Voulez-vous vraiment supprimer cette magasin?');
        if (confirmed) {
            await axios.delete(`http://localhost:8080/magasin/${idMag}`);
            loadMagasins();
            loadVendeurs();
        }
    }
    //chercher

    function searchStores() {
        const searchInput = document.getElementById('site-search');
        const searchTerm = searchInput.value.toLowerCase().trim();

        const rows = Array.from(document.querySelectorAll('table tbody tr'));

        rows.forEach((row) => {
            const storeName = row.querySelector('td:nth-child(3)').textContent.toLowerCase();
            const vendeurs = row.querySelector('td:nth-child(4)').textContent.toLowerCase();
            const ville = row.querySelector('td:nth-child(8)').textContent.toLowerCase();

            if (
                storeName.includes(searchTerm) ||
                vendeurs.includes(searchTerm) ||
                ville.includes(searchTerm)
            ) {
                row.style.display = 'table-row';
            } else {
                row.style.display = 'none';
            }
        });
    }


    // const handleBloquerUser = (id) => {
    //     const confirmed = window.confirm('Êtes-vous sûr de vouloir bloquer cet utilisateur ?');
    //     if (confirmed) {
    //         axios.put(`http://localhost:8080/BloquerDebloquerUser/${id}`, { etat: 'bloque' })
    //             .then(response => {
    //                 console.log('User bloqué successfully');
    //                 loadUtilisateurs();
    //             })
    //             .catch(error => {
    //                 console.error('Error blocking user:', error);
    //             });
    //     }
    // };

    // const handleDebloquerUser = (id) => {
    //     const confirmed = window.confirm('Êtes-vous sûr de vouloir bloquer cet utilisateur ?');
    //     if (confirmed) {
    //         axios.put(`http://localhost:8080/BloquerDebloquerUser/${id}`, { etat: 'active' })
    //             .then(response => {
    //                 console.log('User débloqué successfully');
    //                 loadUtilisateurs();
    //             })
    //             .catch(error => {
    //                 console.error('Error déblocking user:', error);
    //             });
    //     }
    // };

    const navigate = useNavigate();
    const { authState } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    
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
    const sortedMagasins = magasins.slice().sort((a, b) => b.points - a.points);

    const sortMagasinsByPoints = (magasins) => {
        return magasins.slice().sort((a, b) => b.points - a.points);
      };

    return (
        <>
            <HeaderAdmin />
            <div className="box-utilisateur" style={{ width: '100%',  }}>
            <div className='boxCategorieLeft'>
                    <div className='sousBoxCat'>
                    <Link to={"/ComptesUtilisateur"} style={{ textDecoration: 'none' ,color:"black"}}><p>users</p></Link>


                    </div>
                </div>
                <div className="header-box" style={{ justifyContent: 'center' }}>
  <form id="search-util">
    <input
      type="search"
      id="site-search"
      placeholder="Chercher"
      name=""
      onInput={searchStores}
    />
    <button type="submit">
      <FontAwesomeIcon icon={faSearch} />
    </button>
  </form>
</div>
                <table>
                    <thead>
                        <tr>
                        <th>ID</th>
                        <th>Store Image</th>
                        <th>Store Name</th>
                        <th>Sellers</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>City</th>
                       
                        <th>Points</th>

                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                    {sortMagasinsByPoints(magasins).map((magasin, index) => (
                            <tr key={index}>
                                <td key={index}>{magasin.idMag}</td>
                                <td><img src={magasin.imageM} alt="" style={{ width: "60px", height: "50px", borderRadius: "50%" }}></img></td>
                                <td>{magasin.nomMag}</td>
                                <td>
                                    {vendeurs.map((vendeur, indexx) =>
                                        vendeur[0].idMag === magasin.idMag ? (
                                            <p key={indexx}>
                                                {vendeur[1].nom_utilisateur}
                                            </p>
                                        ) : null
                                    )}
                                </td>
                               
                                <td>{magasin.numtelMag}</td>
                                <td>{magasin.emailMag}</td>
                                <td>{magasin.ville}</td>
                              
                                <td>{magasin.points}</td>
                                <td style={{ display: "table-cell" }}>

                                    <a href="#" className="supprimer" onClick={() => deleteMagasin(magasin.idMag)}>
                                       
                                        <FontAwesomeIcon icon={faTrashAlt} className='icon-table' />
                                    </a>



                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="next">
                    <FontAwesomeIcon icon={faAngleLeft} />
                    <p>1/1</p>
                    <FontAwesomeIcon icon={faAngleRight} />
                </div>
            </div >
        </>
    );
}
