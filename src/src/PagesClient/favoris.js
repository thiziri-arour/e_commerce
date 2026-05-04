
import React from 'react'
import { useState, useEffect } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faShield } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import img1 from '../img/fav1.jpg';
import img2 from '../img/fav2.jpg';
import paiment1 from '../img/paiment1.jpg';
import paiment2 from "../img/paiment2.png";
import paiment3 from "../img/paiment3.png";
import { Link } from 'react-router-dom';
import { useContext, useRef } from "react";
import { Outlet, useNavigate } from 'react-router-dom';
import { AuthContext } from '../helpers/AuthContext';

import axios from 'axios'





export default function Panier() {





    const { authState = {} } = useContext(AuthContext);


    const [produits, setProduitsM] = useState([]);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                if (authState.status === true) {
                    const response = await axios.get(`http://localhost:8080/ArticlesFavoris/${authState.id}`);
                    const filteredData = response.data.filter(item => item[1].type === 'principale');
                    setProduitsM(filteredData);
                    console.log(filteredData);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchProducts();
    }, [authState, setProduitsM]);



    const deleteArticlePanier = async (productId) => {
        try {
            if (authState.status === true) {
                await axios.delete(`http://localhost:8080/SupprimerArticlefav/${authState.id}/${productId}`);
                console.log('Article deleted successfully');
                // Refresh the panier after deleting the article
                const updatedProduits = produits.filter(produit => produit[0].id_prod !== productId);
                setProduitsM(updatedProduits);
            }
        } catch (error) {
            console.error(error);
        }
    };



    



    /************************************************ */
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
            <div className="box-panier">
                <div className="left-panier">
                    <h1 style={{ marginBottom: 0 }}>
                        Liste de favoris
                    </h1>
                    <br />
                    <br />
                    <hr />
                    {
                        produits.map((produit, index) => (
                            <div>
                                <div className="produit-panier">
                                    <div className="produit-panier-1">
                                        <Link to={`/Produit/${produit[0].id_prod}`} > <img src={produit[1].imageURL} alt="" /></Link>
                                        <button onClick={() => deleteArticlePanier(produit[0].id_prod)}>
                                            Supprimer<FontAwesomeIcon icon={faTrashCan} />
                                        </button>
                                    </div>

                                    <div className="produit-panier-2">
                                        <p>{produit[0].nom_prod}</p>
                                        <p>{produits[index][3]}</p>
                                        {produit[0]?.prix_promo !== 0 && (
                                            <p className="new" id="prix_promo">{produit[0]?.prix_promo} DA</p>
                                        )}
                                        <p className="new" id="prix" style={{ textDecoration: produit[0]?.prix_promo === 0 ? 'none' : 'line-through' }}>
                                            {produit[0]?.prix_prod} DA
                                        </p>
                                        {produit[0]?.prix_promo !== 0 && (
                                            <span className="pourcentage">
                                                {`-${Math.floor(100 - (produit[0]?.prix_promo / produit[0].prix_prod * 100))}%`}
                                            </span>
                                        )}
                                        
                                    </div>
                                    <div className="produit-panier-3">
                                        <p>{produit[0].prix_prod} DA</p>
                                        
                                    </div>
                                </div>
                                <hr />
                                <br />
                            </div>
                        ))
                    }

                </div>
                <div className="right-panier">
                    <div className="right-panier-down">
                    <img src={img2} alt="" />
                    </div>
                </div>
            </div>

        </>
    )
}
