import React, { useState, useEffect, useContext } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faStar, faTimes } from '@fortawesome/free-solid-svg-icons';
import { AuthContext } from '../helpers/AuthContext';
import axios from 'axios';
import HeaderVendeur from './comp/header';
import { Link, useNavigate } from 'react-router-dom';
import Footer from './../PagesClient/comp/footer';
import {  faXmark, faCameraRotate } from '@fortawesome/free-solid-svg-icons';
import CloudinaryService from '../services/CloudinaryService';
import { faEdit, faLockOpen, faTrashAlt, faCirclePlus, faAngleDown, faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";



export default function Magasin() {
  
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const [produitsM, setProduitsM] = useState([]);
    const handleChange = (e) => {
        const query = e.target.value;
        setSearchQuery(query);
    };

    useEffect(() => {
        let elements = document.querySelectorAll(".elemMag");
        elements[0].classList.add("active");
    }, []);
    useEffect(() => {
        let par = document.querySelectorAll(".boxParama .Consulte");
        par.forEach(element => {
            element.onclick = function () {
                par.forEach(elemen => elemen.classList.remove("active"));
                this.classList.add("active");
            };
        });
        par[1].classList.add("active");
    }, []);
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
    //les information du user
    const { authState } = useContext(AuthContext);
    const { id, nom_utilisateur, email, role } = authState;
    console.log(id)
    // les informations du magasin
    const [magasin, setMagasin] = useState({});
    useEffect(() => {
        loadMagasin();
    }, [authState]);

    const loadMagasin = async () => {
        if (id) {
            try {
                const result = await axios.get(`http://localhost:8080/myMagasin/${id}`);
                const magasinData = result.data;
                setMagasin(magasinData);
                setUpdateMagasin(magasinData);
                setUpdateMagasin2(magasinData);
            } catch (error) {
                console.error(error);
            }
        }
    };
    // modifier la photo(frond brk)
    useEffect(() => {
        let input_file = document.querySelector('input[type="file"]');
        let profile_img = document.querySelector('.profile label');

        input_file.onchange = (e) => {
            let file = e.target.files[0];

            let url = URL.createObjectURL(file);

            profile_img.style.background = `url(${url}) center / cover no-repeat`;
            profile_img.querySelector('.user').style.display = "none";

            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 100)
        }
    }, [])
    const [photoMag, setPhotoMag] = useState('');

    const handleImageUpload = (event) => {
        const selectedFile = event.target.files[0];
        const cloudinaryImageRequest = new FormData();
        cloudinaryImageRequest.append('file', selectedFile);
        cloudinaryImageRequest.append("upload_preset", "FunshopDz");
        cloudinaryImageRequest.append("folder", "E-commerce");

        CloudinaryService.uploadImage(cloudinaryImageRequest)
            .then(response => {
                const newImageURL = response.data.url;
                setPhotoMag(newImageURL); // Update the state with the new image URL

                // Update the magasin image in the database
                axios.put(`http://localhost:8080/myMagasin/${magasin.idMag}/updateImage`, { imageM: newImageURL })
                    .then(response => {
                        console.log("Magasin image updated successfully");
                    })
                    .catch(error => {
                        console.log("Error updating magasin image:", error);
                    });
            })
            .catch(error => {
                console.log('Error uploading image:', error);
            });
    };
    //
    useEffect(() => {
        let editIcon = document.querySelector('.modifyScr');
        let FormModi = document.querySelector('.updateM');
        let xmarkicon = document.querySelector('.xmarkicon');
        editIcon.addEventListener("click", function () {
            FormModi.style.display = "block"
        })
        xmarkicon.addEventListener("click", function () {
            FormModi.style.display = "none"
        })
    }, [])
    const [updateMagasin, setUpdateMagasin] = useState({});
    const handleFormSubmit = (event) => {
        event.preventDefault();

        axios.put(`http://localhost:8080/myMagasin/${magasin.idMag}/updateMagasinInfo`, updateMagasin)
            .then(response => {
                console.log('Magasin info updated successfully');
                loadMagasin();
                let FormModi = document.querySelector('.updateM');
                FormModi.style.display = "none"

            })
            .catch(error => {
                console.log('Error updating magasin info:', error);
            });
    };
    //
    const [updateMagasin2, setUpdateMagasin2] = useState({});
    const handleFormSubmit2 = (event) => {
        event.preventDefault();

        axios.put(`http://localhost:8080/myMagasin/${magasin.idMag}/updateMagInfo`, updateMagasin2)
            .then(response => {
                console.log('Magasin info updated successfully');
                loadMagasin();
                let FormModi2 = document.querySelector('.updateMag');
                FormModi2.style.display = "none"

            })
            .catch(error => {
                console.log('Error updating magasin info:', error);
            });
    };
    useEffect(() => {
        let editIcon2 = document.querySelector('.modifyM');
        let FormModi2 = document.querySelector('.updateMag');
        let xmarkicon2 = document.querySelector('.xmarkicon2');
        editIcon2.addEventListener("click", function () {
            FormModi2.style.display = "block"
        })
        xmarkicon2.addEventListener("click", function () {
            FormModi2.style.display = "none"
        })
    }, [])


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
  
    useEffect(() => {
        if (magasin && magasin.idMag) {
            loadProduitsM();
        }
    }, [magasin]);

    const loadProduitsM = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/produits/${magasin.idMag}`);
            const filteredData = result.data.filter(item => item[1].type === 'principale');
            setProduitsM(filteredData);
        } catch (error) {
            console.error(error);
        }
    };

   

    return (
        <>
            <HeaderVendeur />
            <div className="box-magasin">
                <div className="box-magasin-left">
                   
                    
                    <div className="boxParama">
                    
                        <Link to="/MonMagasin">
                            <div className="Consulte">
                                <a>store</a>
                            </div>
                        </Link>
                        <Link to="/ModifierProfile">
                            <div className="Consulte">
                                <a>personal account</a>
                            </div>
                        </Link>
                    </div>
                </div>
                <div className="box-magasin-right">
                <div className="box-magasin-right">
                    <div className="box-magasin-right-header">
                        
                        <div className="profile">
                            <label style={{ backgroundImage: `url(${magasin.imageM})` }}>
                              
                                
                                <input type="file" accept="image/*" onChange={handleImageUpload} />
                            </label>
                        </div>
                        <div className="scripte">
                            <div className="tite">{magasin.nomMag}</div>
                            <div className="text">
                                {magasin.descMag}
                            </div>
                            <span className="modifyScr" ><i className="fas fa-edit edit-icon"></i></span>
                        </div>
                    </div>
                    <form className="updateM" onSubmit={handleFormSubmit}>
                        <span ><FontAwesomeIcon icon={faXmark} className='xmarkicon' /></span>
                        <label htmlFor="nomMag">artisan name</label>
                        <input type="text" id="nomMag" name="nomMag" placeholder="Nom du magasin" value={updateMagasin.nomMag} required onChange={(event) => setUpdateMagasin(prevState => ({ ...prevState, nomMag: event.target.value }))} />
                        <br />
                        <label htmlFor="descMag">Write your discription here:</label>
                        <textarea type="text" name="descMag" value={updateMagasin.descMag} placeholder="Description du Magasin" onChange={(event) => setUpdateMagasin(prevState => ({ ...prevState, descMag: event.target.value }))} />
                        <button type='submit'>submit</button>
                    </form>
                    <form className='gererMag'>
                        <div>
                            <label htmlFor="adrMag">Store Address:</label>
                            <br />
                            <input type="text" name="adrMag" placeholder="Aucun" value={updateMagasin2.adrMag} readOnly />
                            <br />
                            <label htmlFor="numtelMag">phone number</label>
                            <br />
                            <input type="number" name="numtelMag" placeholder="Aucun" value={updateMagasin2.numtelMag} readOnly />
                            <br />
                        </div>
                        <div>
                            <label htmlFor="emailMag">Email:</label>
                            <br />
                            <input type="email" name="emailMag" placeholder="Aucun" value={updateMagasin2.emailMag} readOnly />
                            <br />
                            <label htmlFor="ville">city</label>
                            <br />
                            <input type="text" name="ville" placeholder="Aucun" value={updateMagasin2.ville} readOnly />
                            <br />
                        </div>
                        <span className="modifyM" ><i className="fas fa-edit edit-icon"></i></span>

                    </form>
                    <form className="updateMag" onSubmit={handleFormSubmit2}>
                        <span ><FontAwesomeIcon icon={faXmark} className='xmarkicon2' /></span>
                        <label htmlFor="adrMag">Adress:</label>
                        <br />
                        <input type="text" id="adrMag" name="adrMag" placeholder="Adresse du magasin" value={updateMagasin2.adrMag} onChange={(event) => setUpdateMagasin2(prevState => ({ ...prevState, adrMag: event.target.value }))} />
                        <br />
                        <label htmlFor="numtelMag">phone number</label>
                        <br />
                        <input type="number" id="numtelMag" name="numtelMag" placeholder="Numéro téléphone du magasin" value={updateMagasin2.numtelMag} onChange={(event) => setUpdateMagasin2(prevState => ({ ...prevState, numtelMag: event.target.value }))} />
                        <br />
                        <label htmlFor="emailMag">Email</label>
                        <br />
                        <input type="email" id="emailMag" name="emailMag" placeholder="Email du magasin" value={updateMagasin2.emailMag} onChange={(event) => setUpdateMagasin2(prevState => ({ ...prevState, emailMag: event.target.value }))} />
                        <br />
                        <label htmlFor="ville">city</label>
                        <br />
                        <input type="text" id="ville" name="ville" placeholder="Ville du magasin" value={updateMagasin2.ville} onChange={(event) => setUpdateMagasin2(prevState => ({ ...prevState, ville: event.target.value }))} />

                        <button type='submit'>Confirmer</button>
                    </form>
                        
                 </div>
                 
                    <div className="produits-mag">
                        
                        {produitsM
                            .filter((produit) => produit[0].nom_prod.toLowerCase().includes(searchQuery.toLowerCase()))
                            .map((produit, index) => (
                                <Link to={`/ProduitMagasin/${produit[0].id_prod}`} className="produitMag" key={index}>
                                    <img src={produit[1].imageURL} alt="" />
                                    <p className='nomP'>{produit[0].nom_prod}</p>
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
                                    <p className="star">
                                        <FontAwesomeIcon icon={faStar} />
                                        {produit[0].note_evaluation}
                                    </p>
                                </Link>
                            ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
