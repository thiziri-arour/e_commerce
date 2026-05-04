import React, { useState, useEffect, useContext } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight, faArrowDown, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import IM from '../img/1.jpg';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router';

export default function MesCommandes() {



  const { authState = {} } = useContext(AuthContext);

  // Liste des commandes
  const [commandes, setCommandes] = useState([]);
  useEffect(() => {
    loadCommandes();
  }, [authState, setCommandes]);

  const loadCommandes = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/MesCommandes/${authState.id}`);
      setCommandes(result.data);
    } catch (error) {
      console.error('Error loading commandes:', error);
    }
  };

  // Liste des articles
  const [expandedRowIndex, setExpandedRowIndex] = useState(null);
  const [articles, setArticles] = useState([]);

  const loadArticles = async (id_cmd) => {
    try {
      const result = await axios.get(`http://localhost:8080/MesArticlesCommande/${id_cmd}`);
      setArticles(result.data);
    } catch (error) {
      console.error('Error loading articles commandes:', error);
    }
  };

  const toggleRow = (index, id_cmd) => {
    setExpandedRowIndex(index === expandedRowIndex ? null : index);

    if (index !== expandedRowIndex) {
      loadArticles(id_cmd);
    }
  };

  const navigate = useNavigate();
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

  return (
    <>
      <Header />
      <div className="box-utilisateur">
        <table>
          <thead>
            <tr>
              <th>Date de commande</th>
              <th>L'adresse de livraison</th>
              <th>Méthode de livraison</th>
              <th>Méthodes de paiement</th>
              <th>Prix total</th>
              <th>Date de livraison estimée</th>
              <th>Produits</th>
            </tr>
          </thead>
          <tbody>
            {commandes.map((commande, index) => (
              <>
                <tr key={index}>
                  <td>{commande.date_cmd}</td>
                  <td>{commande.adr_livraison}</td>
                  <td>{commande.meth_livraison}</td>
                  <td>{commande.meth_payement}</td>
                  <td>{commande.total_cmd}</td>
                  <td>{commande.date_livraison_estimee}</td>
                  <td style={{ display: "table-cell" }}>
                    <button className="btn" onClick={() => toggleRow(index, commande.id_cmd)}>
                      <FontAwesomeIcon icon={index === expandedRowIndex ? faArrowUp : faArrowDown} />
                    </button>
                  </td>
                </tr>
                {index === expandedRowIndex && (
                  <tr key={`articles_${index}`}>
                    <td colSpan="9" style={{ display: "table-cell" }}>
                      <table>
                        <thead>
                          <tr>
                            <th style={{ background: "#f2f7ff" }}>Produit</th>
                            <th style={{ background: "#f2f7ff" }}>Magasin</th>
                            <th style={{ background: "#f2f7ff" }}>Prix</th>
                            <th style={{ background: "#f2f7ff" }}>Nom</th>
                            <th style={{ background: "#f2f7ff" }}>Quantité</th>
                            <th style={{ background: "#f2f7ff" }}>État</th>
                          </tr>
                        </thead>
                        <tbody>
                          {articles.map((article, subIndex) => (
                            <tr key={subIndex}>
                              <td><Link to={`/Produit/${article[0].produit.id_prod}`} > <img src={article[1]} style={{ width: "60px", height: "60px", margin: '0 auto' }}/></Link></td>
                              <td>{article[0].produit.magasin.nomMag}</td>
                              <td>{article[0].produit.prix_prod}</td>
                              <td>{article[0].produit.nom_prod}</td>
                              <td>{article[0].quantite}</td>
                              <td style={{ display: "table-cell" }}>{article[0].etat}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        <div className="next">
          <FontAwesomeIcon icon={faAngleLeft} />
          <p>1/5</p>
          <FontAwesomeIcon icon={faAngleRight} />
        </div>
      </div>
    </>
  );
}
