
import React from 'react'
import { useState, useEffect } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan, faShield } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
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
    const [quantities, setQuantities] = useState([]);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                if (authState.status === true) {
                    const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                    const cart = cartResponse.data;
                    const response = await axios.get(`http://localhost:8080/MesArticles/${cart.id_panier}`);
                    const filteredData = response.data.filter(item => item[1].type === 'principale');
                    setProduitsM(filteredData);
                    const filteredQuantities = response.data.map(item => item[2]);
                    setQuantities(filteredQuantities);
                    console.log(filteredData);
                }
            } catch (error) {
                console.error(error);
            }
        };

        fetchProducts();
    }, [authState, setProduitsM, setQuantities]);



    const deleteArticlePanier = async (productId) => {
        try {
            if (authState.status === true) {
                const confirmation = window.confirm("Êtes-vous sûr de vouloir supprimer cet article du panier ?");
                if (confirmation) {
                    const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                    const cart = cartResponse.data;
                    await axios.delete(`http://localhost:8080/SupprimerArticlePanier/${cart.id_panier}/${productId}`);
                    console.log("Article deleted successfully");
                    // Refresh the t after deleting the article
                    const updatedProduits = produits.filter(produit => produit[0].id_prod !== productId);
                    setProduitsM(updatedProduits);
                }
            }
        } catch (error) {
            console.error(error);
        }
    };




    const handleIncrement = async (productId, quantity) => {
        try {
            const updatedQuantity = quantity + 1;
            const updatedQuantities = [...quantities];
            const index = produits.findIndex(produit => produit[0].id_prod === productId);
            const stock = produits[index][0].stock;
            if (updatedQuantity <= stock) {
                updatedQuantities[index] = updatedQuantity;
                setQuantities(updatedQuantities);

                if (authState.status === true) {
                    const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                    const cart = cartResponse.data;
                    await axios.put(`http://localhost:8080/ModifierQuantite/${cart.id_panier}/${productId}/${updatedQuantity}`);
                    console.log('Quantity updated successfully');
                }

                // Update the produits state with the updated quantity
                const updatedProduits = [...produits];
                updatedProduits[index][2] = updatedQuantity;
                setProduitsM(updatedProduits);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDecrement = async (productId, quantity) => {
        try {
            if (quantity > 1) {
                const updatedQuantity = quantity - 1;
                const updatedQuantities = [...quantities];
                const index = produits.findIndex(produit => produit[0].id_prod === productId);
                updatedQuantities[index] = updatedQuantity;
                setQuantities(updatedQuantities);

                if (authState.status === true) {
                    const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                    const cart = cartResponse.data;
                    await axios.put(`http://localhost:8080/ModifierQuantite/${cart.id_panier}/${productId}/${updatedQuantity}`);
                    console.log('Quantity updated successfully');
                }

                // Update the produits state with the updated quantity
                const updatedProduits = [...produits];
                updatedProduits[index][2] = updatedQuantity;
                setProduitsM(updatedProduits);
            }
        } catch (error) {
            console.error(error);
        }
    };


















    const [totalPrice, setTotalPrice] = useState(0);





    const orderDetails = {
        totalAmount: totalPrice, // Replace with the actual total price of the order
        // Add any other order details needed by Chargili
      };
      
      const userInfo = {
        firstName: authState.prenom,
        lastName: authState.nom,
        email: authState.email,
        // Add any other user information needed by Chargili
      };
      
      const data = {
        orderDetails,
        userInfo,
      };


    //   const initiateChargiliPayment = async (e) => {
    //     e.preventDefault();
    //     let checkout_url = null;
      
    //     // Loop through the produits array
    //     for (const produit of produits) {
    //       const productName = produit[0].nom_prod;
          
    //       // Check if the product name matches a key in the chargiliLinks object
    //       if (chargiliLinks.hasOwnProperty(productName)) {
    //         checkout_url = chargiliLinks[productName];
    //         break; // Exit the loop after finding a match
    //       }
    //     }
      
    //     if (checkout_url) {
    //       try {
    //         const response = await axios.post('http://localhost:8080/initiate-chargili-payment', {
    //           orderDetails: {
    //             totalAmount: totalPrice,
    //             // Add any other order details needed by Chargili
    //           },
    //           userInfo: {
    //             firstName: authState.prenom,
    //             lastName: authState.nom,
    //             email: authState.email,
    //             // Add any other user information needed by Chargili
    //           },
    //           checkout_url
    //         });
    //         console.log(response);
    //         // Open the Chargili payment page in a new window
    //         window.open(checkout_url, '_blank');
    //       } catch (error) {
    //         console.error('Error initiating payment:', error);
    //         // Handle error appropriately
    //       }
    //     } else {
    //       console.error('No matching Chargili link found for the products in the cart.');
    //       // Handle the case where no matching link is found
    //     }
    //   }



























    /***************************** */

    useEffect(() => {
        const updateTotalPrice = async () => {
            // Update the number of products in the cart
            const nbProduitsPanier = produits.length;
            const h1 = document.querySelector(".left-panier h1");
            h1.innerHTML = `Panier(<span>${nbProduitsPanier}</span>)`;

            // Calculate the total price of the cart
            let total = 0;
            produits.forEach((produit, index) => {
                const price = produit[0].prix_promo
                    ? produit[0].prix_promo
                    : produit[0].prix_prod;
                total += price * produits[index][2];
            });

            const totalPanier = document.querySelector(".total p");
            totalPanier.innerHTML = `${total} DA`;

            // Send the updated total price to the backend
            if (authState.status === true) {
                try {
                    const cartResponse = await axios.get(
                        `http://localhost:8080/PanierUser/${authState.id}`
                    );
                    const cart = cartResponse.data;
                    await axios.put(
                        `http://localhost:8080/ModifierTotale/${cart.id_panier}/${total}`
                    );
                    console.log("Total price updated successfully");
                } catch (error) {
                    console.error(error);
                }
            }
        };

        updateTotalPrice();
    }, [produits, quantities, authState]);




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
    //panier vide 
    const isCartEmpty = produits.length === 0;
    const navigate1 = useNavigate()
    const handleAcheterClick = () => {
        if (isCartEmpty) {
          alert("your cart is emty");
        } else {
          updateUserCredit(10); // Add 10 credit for clicking "Acheter"
          navigate1("/Commander");
        }
      };








    const chargiliLinks = {
        "Coffret de bijoux élégant": "https://pay.chargily.com/test/payment-links/01hy4kxydqp74064s5mhhzf20d",
        "Sac à main en perle métallique chic \"Pearl\"": "https://pay.chargily.com/test/payment-links/01hy4m7yhj8314y3c043t2s9k2",
        "Le Laurence - Crème glacé": "https://pay.chargily.com/test/payment-links/01hy4maq0qtk28vbbn40d3580w",
        "Vase de Céramique Traditionnel Algérien": "https://pay.chargily.com/test/payment-links/01hy4mcp0yq9zztnrg6k7hxdvg",
        "Coffret de bijoux élégant-Sac à main en perle métallique chic \"Pearl\"": "https://pay.chargily.com/test/payment-links/01hy79cgdjqx036s17qnd3f81r",
        "Coffret de bijoux élégant-Sac à main en perle métallique chic \"Pearl\"-Le Laurence - Crème glacé": "https://pay.chargily.com/test/payment-links/01hy79eknzqcj81x3jfxgg87vb",
        "Coffret de bijoux élégant-Sac à main en perle métallique chic \"Pearl\"-Le Laurence - Crème glacé-Vase de Céramique Traditionnel Algérien": "https://pay.chargily.com/test/payment-links/01hy79jf8z2fzaah7z3pxamnn9",
        "Sac à main en perle métallique chic \"Pearl\"-Le Laurence - Crème glacé": "https://pay.chargily.com/test/payment-links/01hy79kmsc6zjgq2mfxkkg7sqy",
        "Sac à main en perle métallique chic \"Pearl\"-Le Laurence - Crème glacé-Vase de Céramique Traditionnel Algérien": "https://pay.chargily.com/test/payment-links/01hy79njctt9j5p5ndarp7wwfe",
        "Le Laurence - Crème glacé-Vase de Céramique Traditionnel Algérien": "https://pay.chargily.com/test/payment-links/01hy79sd2yqkthvqv8kgfrfn36"
      };
      
      const initiateChargiliPayment = async (e) => {
        e.preventDefault();
        let checkout_url = null;
      
        // Get the product names in the cart
        const productNames = produits.map(produit => produit[0].nom_prod);
      
        // Sort the product names alphabetically
        productNames.sort();
      
        // Create a key based on the sorted product names
        const key = productNames.join('-');
      
        // Check if the key exists in the chargiliLinks object
        if (chargiliLinks.hasOwnProperty(key)) {
          checkout_url = chargiliLinks[key];
        } else {
          console.error('No matching Chargili link found for the products in the cart.');
        }
      
        if (checkout_url) {
          try {
            updateUserCredit(20);
            const response = await axios.post('http://localhost:8080/initiate-chargili-payment', {
              orderDetails: {
                totalAmount: totalPrice,
                // Add any other order details needed by Chargili
              },
              userInfo: {
                firstName: authState.prenom,
                lastName: authState.nom,
                email: authState.email,
                // Add any other user information needed by Chargili
              },
              checkout_url
            });
            console.log(response);
            // Open the Chargili payment page in a new window
            window.open(checkout_url, '_blank');
          } catch (error) {
            console.error('Error initiating payment:', error);
            // Handle error appropriately
          }
        }
      }


      const updateUserCredit = async (amount) => {
        try {
         
          if (authState.status === true) {
            await axios.put(`http://localhost:8080/updateCredit/${authState.id}/${amount}`);
            console.log(`User credit updated by ${amount}`);
          }
        } catch (error) {
          console.error(error);
        }
      };

















    return (
        <>
            <Header />
            <div className="box-panier">
                <div className="left-panier">
                    <h1 style={{ marginBottom: 0 }}>
                        cart(<span>3</span>)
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
                                            <FontAwesomeIcon icon={faTrashCan} />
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
                                        {produit[0].prix_promo ? (
                                            <p>{produit[0].prix_promo * produits[index][2]} DA</p>
                                        ) : (
                                            <p>{produit[0].prix_prod * produits[index][2]} DA</p>
                                        )}
                                        <div>
                                            <button
                                                className="minusButton"
                                                onClick={() => handleDecrement(produit[0].id_prod, produit[2])}
                                            >-</button>
                                            <span>{produits[index][2]}</span>
                                            <button
                                                className="plusButton"
                                                onClick={() => handleIncrement(produit[0].id_prod, produit[2])}
                                                style={{ cursor: produit[2] >= produit[0].stock ? "not-allowed" : "pointer" }}
                                                disabled={produit[2] >= produit[0].stock}
                                                title={produit[2] >= produit[0].stock ? "Hors stock" : ""}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <hr />
                                <br />
                            </div>
                        ))
                    }

                </div>
                <div className="right-panier">
                    <div className="right-panier-up">
                        <h1>chckout point</h1>
                        <hr />
                        <div className="total">
                            <h2 style={{ paddingBottom: 0 }}>Total :</h2>
                            <p style={{ fontWeight: "bold" }}> DA</p>
                        </div>
                        <button onClick={handleAcheterClick}><p>order those products</p></button>
                        <br></br>
                        <p >or </p>
                  <br></br>
                           <button onClick={initiateChargiliPayment}><p>puy with chargily</p></button>
                    </div>
                   
                </div>
            </div>

        </>
    )
}
