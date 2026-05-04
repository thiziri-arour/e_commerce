import React, { useState, useEffect, useContext } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight, faArrowDown, faArrowRight, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import IM from '../img/1.jpg';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router';

export default function MesCommandes() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  


  const { authState = {} } = useContext(AuthContext);

  // Liste des commandes
  const [commandes, setCommandes] = useState([]);
  useEffect(() => {
    loadCommandes();
  }, [authState, setCommandes]);

  const loadCommandes = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/Commandes/${authState.id}`);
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
      const result = await axios.get(`http://localhost:8080/ArticlesCommande/${id_cmd}/${authState.id}`);
      setArticles(result.data);
    } catch (error) {
      console.error('Error loading articles commandes:', error);
    }
  };

  const handleTraitement = (commande) => {
    localStorage.setItem('commandeInfo', JSON.stringify(commande));
    localStorage.setItem('articlesInfo', JSON.stringify(articles));
  };

  const toggleRow = (index, id_cmd) => {
    setExpandedRowIndex(index === expandedRowIndex ? null : index);

    if (index !== expandedRowIndex) {
      loadArticles(id_cmd);
    }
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
      <Header />
      <div className="box-utilisateur">
        <table>
          <thead>
            <tr>
            <th>Order Date</th>
<th>Delivery Address</th>
<th>Delivery Method</th>
<th>Payment Method</th>
<th>Customer</th>
<th>Status</th>
<th>Products</th>
<th>Process</th>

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
                  <td>{commande.client.nom + ' ' + commande.client.prenom}</td>
                  <td>{commande.etat_cmd}</td>
                  <td style={{ display: 'table-cell' }}>
                    <button className="btn" onClick={() => toggleRow(index, commande.id_cmd)}>
                      <FontAwesomeIcon icon={index === expandedRowIndex ? faArrowUp : faArrowDown} />
                    </button>
                  </td>
                  <td style={{ display: 'table-cell' }}>
                    <button
                      className="btn"
                      style={{ borderRadius: '50%', width: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                      onClick={() => handleTraitement(commande)}
                    >
                      <Link to="/TraiterUneCommande" style={{ color: 'inherit' }}>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </button>
                  </td>
                </tr>
                {index === expandedRowIndex && (
                  <tr key={`articles_${index}`}>
                    <td colSpan="9" style={{ display: 'table-cell' }}>
                      <table>
                        <thead>
                          <tr>
                          <th style={{ background: '#f2f7ff' }}>Product</th>
                          <th style={{ background: '#f2f7ff' }}>Store</th>
                          <th style={{ background: '#f2f7ff' }}>Price</th>
                          <th style={{ background: '#f2f7ff' }}>Name</th>
                          <th style={{ background: '#f2f7ff' }}>Quantity</th>
                          <th style={{ background: '#f2f7ff' }}>Status</th>

                          </tr>
                        </thead>
                        <tbody>
                          {articles.map((article, subIndex) => (
                            <tr key={subIndex}>
                              <td>
                                <Link to={`/Produit/${article[0].produit.id_prod}`}>
                                  {' '}
                                  <img src={article[1]} style={{ width: '60px', height: '60px', margin: '0 auto' }} />
                                </Link>
                              </td>
                              <td>{article[0].produit.magasin.nomMag}</td>
                              <td>{article[0].produit.prix_prod}</td>
                              <td>{article[0].produit.nom_prod}</td>
                              <td>{article[0].quantite}</td>
                              <td style={{ display: 'table-cell' }}>{article[0].etat}</td>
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
