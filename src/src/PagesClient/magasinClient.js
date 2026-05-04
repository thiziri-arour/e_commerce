import React from 'react';
import { useState, useEffect, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faStar, faTimes } from '@fortawesome/free-solid-svg-icons';
import { AuthContext } from '../helpers/AuthContext';
import axios from 'axios'
import photoMag from '../img/photoMag.png';
import chemise from '../img/chemise femme.jpg';
import costemdefemme from '../img/costemdefemme.png';
import sandale from '../img/sandale.jpg';
import robe from '../img/robe2.jpg';
import chemise2 from '../img/chemise.jpg';
import jogging from '../img/jogging.jpg';
import chaussure from '../img/1 (6).jpg';
import chemise3 from '../img/chemise femme.jpg';
import { Link, useParams } from 'react-router-dom';
import Header from './comp/header';
import Footer from './comp/footer';
import Magasin from '../PagesVendeur/Magasin';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import {useSearchParams } from 'react-router-dom';




export default function MagasinClient() {
    const { idMag } = useParams()
    localStorage.setItem('magasinDataForClient', idMag);
    const { authState = {} } = useContext(AuthContext);

    // les informations du magasin
    const idMagasin = localStorage.getItem('magasinDataForClient');
    console.log(idMagasin);
    console.log(typeof (idMagasin))

    const [magasin, setMagasin] = useState({});
    const loadMagasin = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/Magasin/${idMagasin}`);
            const magasinData = result.data;
            setMagasin(magasinData);
            console.log(magasinData)
        } catch (error) {
            console.error(error);
        }
    };
    console.log(magasin)
    useEffect(() => {
        loadMagasin();

    }, [idMagasin]);


    // les informations des produits
    const [produitsM, setProduitsM] = useState([]);
    useEffect(() => {
        if (idMagasin) {
            loadProduitsM();
        }
    }, [idMagasin]);

    const loadProduitsM = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/produits/${idMagasin}`);
            const filteredData = result.data.filter(item => item[1].type === 'principale');
            setProduitsM(filteredData);
            console.log(filteredData);
        } catch (error) {
            console.error(error);
        }
    };
    console.log(produitsM)

    /////
    /*chercher*/
    function showChercher() {
        let btnR = document.querySelector("#btnR");
        let InputCh = document.querySelector("#search-utili input");
        let btnSu = document.querySelector('#search-utili button[type="submit"]');
        let btnC = document.querySelector(".cancel-icon");

        InputCh.style.opacity = 1;
        btnSu.style.opacity = 1;
        btnC.style.opacity = 1;
        btnR.style.opacity = 0;
    }
    function hideChercher() {
        let btnR = document.querySelector("#btnR");
        let InputCh = document.querySelector("#search-utili input");
        let btnSu = document.querySelector('#search-utili button[type="submit"]');
        let btnC = document.querySelector(".cancel-icon");

        InputCh.style.opacity = 0;
        btnSu.style.opacity = 0;
        btnC.style.opacity = 0;
        btnR.style.opacity = 1;
    }
    const [showSearch, setShowSearch] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 550px)");
        setShowSearch(mediaQuery.matches);
        const listener = () => setShowSearch(mediaQuery.matches);
        mediaQuery.addListener(listener);
        return () => mediaQuery.removeListener(listener);
    }, []);
    // chercher 
    const [searchQuery, setSearchQuery] = useState("");
    const handleChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
    };
    console.log("hi")
    console.log(magasin)

    return (
        <>
            <Header />

            
          









            <div className="box-magasin-client">
            <form id="search-utili">
                    <button type="button" id="btnR" onClick={showChercher} style={{ opacity: showSearch ? 0 : 1 }} >
                        <FontAwesomeIcon icon={faSearch} />
                    </button>
                    <input type="search" id="site-search" placeholder="Chercher" name="" style={{ opacity: showSearch ? 1 : 0 }} value={searchQuery}
                        onChange={handleChange} />
                    <button type="submit" style={{ opacity: showSearch ? 1 : 0 }}>
                        <FontAwesomeIcon icon={faSearch} />
                    </button>
                    <button type="button" className="cancel-icon" onClick={hideChercher} >
                        <FontAwesomeIcon icon={faTimes} />
                    </button>



                    



                </form>
                <div className="box-magasin-right-header">
                    <img src={magasin.imageM} alt="Magasin" />
                    <div className="scripte">
                        <div className="tite">{magasin.nomMag}</div>
                        <div className="text">{magasin.descMag}</div>
                    </div>
                    <Link to={`/Messagerie/${magasin.idMag}/${authState.id}`} className="contact-button">
                        <FontAwesomeIcon icon={faEnvelope} />
                        <span>Contact</span>
                    </Link>
                </div>

                <form id="search-utili" className="gererMag">
                    <div>
                        <label htmlFor="adrMag">Adresse du magasin:</label>
                        <input type="text" name="adrMag" placeholder="Aucun" value={magasin.adrMag} readOnly />
                        <label htmlFor="numtelMag">Numéro téléphone du magasin:</label>
                        <input type="number" name="numtelMag" placeholder="Aucun" value={magasin.numtelMag} readOnly />
                    </div>
                    <div>
                        <label htmlFor="emailMag">Email du magasin:</label>
                        <input type="email" name="emailMag" placeholder="Aucun" value={magasin.emailMag} readOnly />
                        <label htmlFor="ville">Ville du magasin:</label>
                        <input type="text" name="ville" placeholder="Aucun" value={magasin.ville} readOnly />
                    </div>
                </form>

                <div className="produits-container">
                    <div className="produits-mag">
                        {produitsM.filter(produit =>
                            produit[0].nom_prod.toLowerCase().includes(searchQuery.toLowerCase())
                        ).map((produit, index) => (
                            <Link to={`/Produit/${produit[0].id_prod}`} className="produitMag" key={index}>
                                <img src={produit[1].imageURL} alt="Produit" />
                                <p className="nomP">{produit[0].nom_prod}</p>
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
                                <div className="star">
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                    <FontAwesomeIcon icon={faStar} />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}