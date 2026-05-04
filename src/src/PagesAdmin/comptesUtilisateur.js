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

export default function ComptesUtilisateur() {
  const navigate = useNavigate();
  const { authState } = useContext(AuthContext);
  const [currentUser, setCurrentUser] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  const [filteredUtilisateurs, setFilteredUtilisateurs] = useState([]);
  const [filtre, setFiltre] = useState("Tous les comptes");
  const [searchQuery, setSearchQuery] = useState('');
  const [showChangeRole, setShowChangeRole] = useState(false);

  const handleChangeFiltre = (event) => {
    setFiltre(event.target.value);

    if (event.target.value === "Tous les comptes") {
      setFilteredUtilisateurs(utilisateurs);
    } else if (event.target.value === "Admin") {
      const filteredUsers = utilisateurs.filter(user => user.role === "admin" || user.role === "sousAdmin");
      setFilteredUtilisateurs(filteredUsers);
    } else if (event.target.value === "Venduer") {
      const filteredUsers = utilisateurs.filter(user => user.role === "proprietaireMagasin" || user.role === "gestionnaireMagasin");
      setFilteredUtilisateurs(filteredUsers);
    } else if (event.target.value === "Client") {
      const filteredUsers = utilisateurs.filter(user => user.role === "client");
      setFilteredUtilisateurs(filteredUsers);
    }
  };

  const handleSearchQueryChange = (event) => {
    setSearchQuery(event.target.value);
    filterUsers(event.target.value);
  };

  const filterUsers = (query) => {
    const filteredUsers = utilisateurs.filter(
      (user) =>
        user.nom.toLowerCase().includes(query.toLowerCase()) ||
        user.prenom.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase()) ||
        user.role.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredUtilisateurs(filteredUsers);
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".element");
    elements[1].classList.add("active");
  }, []);

  const [utilisateurs, setUtilisateurs] = useState([]);
  useEffect(() => {
    loadUtilisateurs();
  }, []);

  const loadUtilisateurs = async () => {
    try {
      const result = await axios.get("http://localhost:8080/utilisateurs");
      setUtilisateurs(result.data);
      setFilteredUtilisateurs(result.data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const handleDeleteUser = (id) => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?');
    if (confirmed) {
      axios.delete(`http://localhost:8080/DeleteUser/${id}`)
        .then(response => {
          console.log('User deleted successfully');
          loadUtilisateurs();
        })
        .catch(error => {
          console.error('Error deleting user:', error);
        });
    }
  };

  const handleBloquerUser = (id) => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir bloquer cet utilisateur ?');
    if (confirmed) {
      axios.put(`http://localhost:8080/BloquerDebloquerUser/${id}`, { etat: 'bloque' })
        .then(response => {
          console.log('User bloqué successfully');
          loadUtilisateurs();
        })
        .catch(error => {
          console.error('Error blocking user:', error);
        });
    }
  };

  const handleDebloquerUser = (id) => {
    const confirmed = window.confirm('Êtes-vous sûr de vouloir bloquer cet utilisateur ?');
    if (confirmed) {
      axios.put(`http://localhost:8080/BloquerDebloquerUser/${id}`, { etat: 'active' })
        .then(response => {
          console.log('User débloqué successfully');
          loadUtilisateurs();
        })
        .catch(error => {
          console.error('Error déblocking user:', error);
        });
    }
  };

  const handleChangerRole = (id) => {
    const confirmed = window.confirm('are you sure you want to add this user as admin');
    if (confirmed) {
      axios.put(`http://localhost:8080/ChangerRole/${id}`, { role: 'admin' })
        .then(response => {
          console.log(' role changed successfully');
          loadUtilisateurs();
          setShowChangeRole(false);
        })
        .catch(error => {
          console.error('Error changing role:', error);
        });
    }
  };
  
  
  const addAdmin = () => {
    setShowChangeRole(true);
    const filteredUsers = utilisateurs.filter(user => (user.role === "client" || user.role === "proprietaireMagasin") && user.etat === "active");
    setFilteredUtilisateurs(filteredUsers);
};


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
      <div class="header-container">
      <HeaderAdmin />
      <div className="box-utilisateur"> 
      <div className='boxuserleft'>
  <div className='sousBoxCat'>
    <Link to={"/GererMagasinAdmin"} style={{ textDecoration: 'none', color: "black", textAlign: 'center', display: 'block' }}>
      <p>stores</p>
    </Link>
  </div>
</div>
       <div className='boxuserright'>
        <div className="header-box">
          <select value={filtre} onChange={handleChangeFiltre}>
            <option value="Tous les comptes">Tous les comptes</option>
            <option value="Admin">Admin</option>
            <option value="Venduer">Venduer</option>
            <option value="Client">Client</option>
          </select>
          <form id="search-util">
            <input
              type="search"
              id="site-search"
              placeholder="Chercher"
              name=""
              value={searchQuery}
              onChange={handleSearchQueryChange}
            />
            <button type="submit">
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </form>
          {authState.role !== "sousAdmin" && (
           <div onClick={addAdmin} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
           <FontAwesomeIcon icon={faCirclePlus} className="icon-plus" />
           <button style={{ backgroundColor: 'black', border: 'none', color: 'white', padding: '10px 20px', textAlign: 'center', textDecoration: 'none', display: 'inline-block', fontSize: '16px', marginLeft: '5px', borderRadius: '5px' }}>Add Admin</button>
         </div>
         
          )}
        </div>
        <table>
          <thead>
             <tr>
                <th>ID</th>
                <th>Last Name</th>
                <th>First Name</th>
                <th>Email</th>
                <th>Inscription Date</th>
                <th>Role</th>
                <th>Signals</th>
                <th>State</th>
                <th>Actions</th>
            </tr>

          </thead>
          <tbody>
            {filteredUtilisateurs.map((utilisateur, index) => (
              (authState.role !== 'sousAdmin' || utilisateur.role !== 'sousAdmin') && (
                <tr key={index}>
                  <td key={index}>{utilisateur.id}</td>
                  <td>{utilisateur.nom}</td>
                  <td>{utilisateur.prenom}</td>
                  <td>{utilisateur.email}</td>
                  <td>{utilisateur.date_inscription}</td>
                  <td>
          {utilisateur.role === 'proprietaireMagasin'
            ? 'artisan'
            : utilisateur.role}
        </td>
                  <td>{utilisateur.nb_signal}</td>
                  <td>{utilisateur.etat}</td>
                  <td style={{ display: "table-cell" }}>
                    {showChangeRole ? (
                      utilisateur.role !== 'admin' && (
                        <a href="#" className="changer-role" onClick={() => handleChangerRole(utilisateur.id)}>
                          change role to admin
                        </a>
                      )
                    ) : (
                      utilisateur.role !== 'admin' && (
                        <>
                          {utilisateur.etat === 'active' ? (
                            <a href="#" className="bloquer" onClick={() => handleBloquerUser(utilisateur.id)}>
                              Bloquer
                              <FontAwesomeIcon icon={faBan} className="icon-table" />
                            </a>
                          ) : (
                            <a href="#" className="debloquer" onClick={() => handleDebloquerUser(utilisateur.id)}>
                              
                              <FontAwesomeIcon icon={faLockOpen} className="icon-table" />
                            </a>
                          )}
                          <a href="#" className="supprimer" onClick={() => handleDeleteUser(utilisateur.id)}>
                           
                            <FontAwesomeIcon icon={faTrashAlt} className='icon-table' />
                          </a>
                        </>
                      )
                    )}
                  </td>
                </tr>
              )
            ))}
          </tbody>
        </table>
        <div className="next">
          <FontAwesomeIcon icon={faAngleLeft} />
          <p>1/1</p>
          <FontAwesomeIcon icon={faAngleRight} />
        </div>
      </div>
      </div>
      </div>
    </>
  );
}
