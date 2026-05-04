import React from 'react'
import Header from './comp/header'
import Footer from './comp/footer'
import '../cssfiles/font-family.css';
import '../cssfiles/styleClient.css';
import '../cssfiles/Responsive.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import Homepageimg from '../img/frame-1@3x.png';

import diamondBadge from '../img/diamond-badge.png';
import goldBadge from '../img/gold-badge.png';
import silverBadge from '../img/silver-badge.png';
import bronzeBadge from '../img/bronze-badge.png';


import tin from '../img/tin.jpg';
import artisan from '../img/artisan.jpg';

import { useState, useEffect } from "react";
import axios from 'axios'
import { Link } from 'react-router-dom';

//**************************************************************** */
import { useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../helpers/AuthContext';


//**************************************************************** */


export default function Home() {

    //**************************************************************** */
    const { authState = {} } = useContext(AuthContext);
    const navigate = useNavigate();

    const checkAuthState = async () => {
        console.log('authState status is ' + authState.status);
        console.log('authState id is ' + authState.id);

        if (authState.status === true) {
            try {
                if (authState.role === "client") {
                    navigate("/");
                } else if (authState.role === "admin" ) {
                    navigate("/ComptesUtilisateur");
                } else if (authState.role === "proprietaireMagasin") {
                    navigate("/MonMagasin");
                }
            } catch (error) {
                console.error(error);
            }
        }
    };

    useEffect(() => {
        checkAuthState();
    }, [authState, navigate]);


    //**************************************************************** */


    // les informations des produits
    const [produits, setProduitsM] = useState([]);
    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:8080/produitsWithImg');
            const filteredData = response.data.filter(item => item[1].type === 'principale');
            setProduitsM(filteredData);
        } catch (error) {
            console.error(error);
        }
    };
    console.log()

    fetchProducts();
    //
    const [produitEv, setProduitsEv] = useState([]);
    const fetchProductsEv = async () => {
        try {
            const response = await axios.get('http://localhost:8080/produitsWithImg');
            const filteredData = response.data.filter(item => item[1].type === 'principale');
            setProduitsEv(filteredData);
        } catch (error) {
            console.error(error);
        }
    };
    console.log()

    fetchProductsEv();
    //
    const [produitpromo, setProduitspromo] = useState([]);
    const fetchProductspromo = async () => {
        try {
            const response = await axios.get('http://localhost:8080/produitsWithImg');
            const filteredData = response.data.filter(item => item[1].type === 'principale');
            setProduitspromo(filteredData);
        } catch (error) {
            console.error(error);
        }
    };
    console.log()

    fetchProductspromo();


    // les magasins
    const [magasins, setMagasins] = useState([]);
    const fetchMagasins = async () => {
        try {
            const response = await axios.get('http://localhost:8080/myMagasin');
            setMagasins(response.data);
        } catch (error) {
            console.error(error);
        }
    };
    useEffect(() => {
        fetchMagasins();
    }, []);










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
            <div className="content">
                {/* Image with text section */}


             <div className="image-text-section">
                    <img src={Homepageimg} alt="HOME PAGE PHOTO" />
                    <div className="text">
                        <h2>Our Market Specializes In selling articles of different craftsmen and multiple categories.</h2>
                        <p></p>
                        <button onClick={() => navigate("/shop")}>Browse Our Shop</button>
                                            
                    </div>
             </div>

             <div className="divproduits" >
              
    <br />
    <div className="divproduits">
    <span style={{ marginTop: '50px', marginBottom: '50px' }}>Our winners </span>
    <br />
    <div className="produits" style={{width: '100%' , marginLeft:'150px'}}>
  {
    magasins
      .slice(0, 3) // Display only the first 4 items
      .map((magasin, index) => (
        <Link to={`/Magasin/${magasin.idMag}`} className="produit magasinHome" key={index} onClick={() => updateUserCredit(10)} style={{ position: 'relative', display: 'inline-block', marginRight: '40px', marginBottom: '20px', textAlign: 'center' }}>
          {/* Badge images */}
          
          {index === 0 && <img src={goldBadge} className="badge" alt="Golden Badge" style={{ position: 'absolute', top: '-35px', left: '150px', width: '150px', height: 'auto' }} />}
          {index === 1 && <img src={silverBadge} className="badge" alt="Silver Badge" style={{ position: 'absolute', top: '-64px', left: '160px', width: '155px', height: 'auto' }} />}
          {index === 2 && <img src={bronzeBadge} className="badge" alt="Bronze Badge" style={{ position: 'absolute', top: '-32px', left: '160px', width: '180px', height: 'auto' }} />}
          {/* Magasin details */}
          <p className="star"><FontAwesomeIcon icon={faStar} />{magasin.evalMag}</p>
          <img className="imgartisan" src={magasin.imageM} alt="" />
          <p className='nomProd'>{magasin.nomMag}</p>
        </Link>
      ))
  }
</div>

</div>
</div>


            <div className="divproduits">
                    <span style={{ marginTop: '50px', marginBottom: '50px' }}>top ranked productes</span>
                    <br />
                    <div className="produits">
                        {produitEv
                            .sort((a, b) => b[0].note_evals - a[0].note_evals)
                            .slice(0, 4) // Display only the first 3 items
                            .map((produit, index) => (
                                <Link to={`/Produit/${produit[0].id_prod}`} className="produit" key={index} onClick={() => updateUserCredit(5)}>
                                    <p className="star"><FontAwesomeIcon icon={faStar} />{produit[0].note_evals}</p>
                                    <img src={produit[1].imageURL} alt="" />
                                    <p className='nomProd'>{produit[0].nom_prod}</p>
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
                                </Link>
                            ))}
                    </div>
            </div>


            </div>


            <div className="divproduits" style={{ display: 'none' }} >
            <span style={{ marginTop: '50px', marginBottom: '50px' }}>most selled products</span>
                <div className="produits">
                    {
                        produitpromo
                            .sort((a, b) => (a[0].prix_promo / a[0].prix_prod * 100) - (b[0].prix_promo / b[0].prix_prod * 100))
                            .map((produit, index) => (
                                <Link to={`/Produit/${produit[0].id_prod}`} className="produit">
                                    <p className="star"><FontAwesomeIcon icon={faStar} />{produit[0].note_evals}</p>
                                    <img src={produit[1].imageURL} alt="" />
                                    <p className='nomProd'>{produit[0].nom_prod}</p>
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
                                    )}    </Link>
                            ))
                    }
                </div>
            </div>


          
            <div className="divproduits" style={{ display: 'none' }}>
                <span >Nouveaux produits</span>
                <br />
                <div className="produits">
                    {
                        produits
                            .sort((a, b) => new Date(a[0].date_creation) - new Date(b[0].date_creation))
                            .map((produit, index) => (
                                <Link to={`/Produit/${produit[0].id_prod}`} className="produit" key={index}>
                                    <p className="star"><FontAwesomeIcon icon={faStar} />{produit[0].note_evals}</p>
                                    <img src={produit[1].imageURL} alt="" />
                                    <p className='nomProd'>{produit[0].nom_prod}</p>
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
                                </Link>
                            ))
                    }
                </div>
            </div>
 {/* What do we do section */}
 <section id="what-we-do">
  <div className="container">
    <div className="text">
      <h2>What do we do?</h2>
      <p>Our platform connects Algerian artisans with a global audience, facilitating sales, fostering creativity, and preserving cultural heritage. Through intuitive features and community support, we empower artisans to thrive in a modern marketplace while offering customers access to unique, handcrafted treasures.</p>
    </div>
    <div className="images-container">
      <div className="image">
        <img src={tin} alt="Announcement" />
      </div>
      
    </div>
  </div>
</section>


                {/* Testimonials section */}
                <section id="testimonials">
  <h2>Testimonials</h2>
  <div className="testimonials-container">
    <div className="testimonial">
      <p className="quote">"Grâce à cette plateforme, j'ai pu vendre mes tapis à des clients à travers toute l'Algérie. Mon travail est enfin reconnu et apprécié.""
      </p>
      <p className="author">- Amel Benmahdi</p>
    </div>
    <div className="testimonial">
      <p className="quote">"Cette application m'a permis de montrer mes poteries à un public beaucoup plus large. Les commandes ne cessent d'augmenter!"
      </p>
      <p className="author">- Karim Belkacem</p>
    </div>
    <div className="testimonial">
      <p className="quote">"Je suis impressionnée par le soutien et les outils marketing offerts. Mes broderies connaissent un succès que je n'aurais jamais imaginé."
      </p>
      <p className="author">- Leila Haddad</p>
    </div>
    
  </div>
</section>

            
            <Footer />

        </>
    )
}
