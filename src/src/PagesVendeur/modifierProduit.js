import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import CloudinaryService from '../services/CloudinaryService';
import HeaderVendeur from './comp/header';
import '../cssfiles/font-family.css';
import '../cssfiles/styleClient.css';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router-dom';

function ModifierProduit() {
    


    const { id_prod } = useParams();
    localStorage.setItem('modifierProduit', id_prod);
    // get produit
    const [selectedCategory, setSelectedCategory] = useState('');
    const [product, setProduct] = useState();
    const idProd = localStorage.getItem('modifierProduit');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8080/produit/${idProd}`
                );
                setProduct(response.data[0][0]);
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        };

        fetchProduct();
    }, [idProd]);


    //
    // liste de categorie
    const [categories, setCategories] = useState([])
    useEffect(() => {
        loadCategories();
    }, [])
    const loadCategories = async () => {
        const result = await axios.get("http://localhost:8080/categories");
        setCategories(result.data);
    };

    //liste de sous categorie
    const [souscategorie, setsouscategorie] = useState([])
    useEffect(() => {
        loadSouscategorie();
    }, [])
    const loadSouscategorie = async () => {
        const result = await axios.get("http://localhost:8080/sousCategories");
        setsouscategorie(result.data);
        setSelectedCategory(product.sousCategorie.categorie.id_cat)
    };
    //
    //filtrer les sousCategories


    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };
    const filteredSubcategories = souscategorie.filter(
        (subCategory) => subCategory.categorie.id_cat == selectedCategory
    );

    var souCat = "";

    // objet of product


    const handleInputChange = (e) => {
        e.preventDefault();
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    const handleSousCategoryChange = (event) => {
        // handle category change logic
    };
    const navigate2 = useNavigate();
    const SubmitUpdate = async (event) => {
        event.preventDefault();

        try {
            const response = await axios.put(`http://localhost:8080/produit/${idProd}`, product);
            console.log('Product updated:', response.data);
            navigate2('/GererProduits');
        } catch (error) {
            console.error('Error updating product:', error);

        }
    };













    const DEFAULT_PRODUCT_IMAGE_URL = 'http://res.cloudinary.com/dosaz9hwm/image/upload/v1685968157/E-commerce/oyjpwf1qwcfi9cnpgtth.png';
    const [imageURL, setImageURL] = useState(DEFAULT_PRODUCT_IMAGE_URL);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const { authState = {} } = useContext(AuthContext);
    const { id } = authState;


    const navigate1 = useNavigate();

    useEffect(() => {
        console.log('authState status is ' + authState.status);
        console.log('authState id is ' + authState.id);

        if (authState.status === 'undefined') {
            setIsLoading(true);
        } else {
            setIsLoading(false);
        }

        if (authState.status === false) {
            navigate('/login');
        }
    }, [authState, navigate]);

    useEffect(() => {
        let elements = document.querySelectorAll(".elemMag");
        elements[1].classList.add("active");
    }, []);
    //
    const today = new Date().toISOString().split("T")[0];

    // tomorrow
    const tomorrow = new Date(new Date().getTime() + 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0];



    //les information du user
    console.log(id)
    // les informations du magasin
    useEffect(() => {
        loadMagasin();
    }, []);

    const loadMagasin = async () => {
        if (id) {
            try {
                const result = await axios.get(`http://localhost:8080/myMagasin/${id}`);
                const magasinData = result.data;
                setMagasin(magasinData);
                // Store magasin data in local storage
                localStorage.setItem('magasinData', JSON.stringify(magasinData));
            } catch (error) {
                console.error(error);
            }
        }
    };

    // Retrieve magasin data from local storage if available
    const storedMagasinData = localStorage.getItem('magasinData');
    const [magasin, setMagasin] = useState(
        storedMagasinData ? JSON.parse(storedMagasinData) : []
    );

    //objet de produit
    const dateToday = new Date();
    const formattedDate = dateToday.toISOString().split("T")[0];
    console.log(formattedDate)







    ///

    useEffect(() => {
        setImageURL(DEFAULT_PRODUCT_IMAGE_URL);
    }, []);




    const [secondaryImages, setSecondaryImages] = useState([]);
    const [defaultImg, setDefaultImg] = useState(
        {
            0: true,
            1: true,
            2: true,
            3: true
        }
    );
    const handleSecondaryImageChange = (event, index) => {
        const file = event.target.files[0];
        const updatedSecondaryImages = [...secondaryImages];
        updatedSecondaryImages[index] = file;
        setSecondaryImages(updatedSecondaryImages);

        const reader = new FileReader();

        reader.onloadend = () => {
            const updatedImages = [...selectedImages];
            updatedImages[index] = reader.result;
            setSelectedImages(updatedImages);
            setDefaultImg(prevState => ({
                ...prevState,
                [index]: true
            })); // Set defaultImg to false when a file is selected
        };

        if (file) {
            reader.readAsDataURL(file);
        }
    };


    console.log(defaultImg)

    // image frondend
    const [selectedImages, setSelectedImages] = useState([]);
    //
    // annuler
    const annuler = () => {
        navigate("/GererProduits")
    }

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
            <HeaderVendeur />
            <div className="box-formulaire-produit">
                <h3>
                    <center>update</center>
                </h3>
                <hr />
                <div className="input-formulaire-produit">
                    {product ? (
                        <form action="" className='ajouterProdForm' onSubmit={SubmitUpdate} >
                            <label htmlFor="categorie">Category *  :</label><br />
                            <select value={selectedCategory} name='id_cat' required onChange={handleCategoryChange}>
                                <option value="">select</option>
                                {categories.map((categorie, index) => (
                                    <option key={index} value={categorie.id_cat}>
                                        {categorie.nom}
                                    </option>
                                ))}
                            </select>
                            <br />
                            <label htmlFor="sousCategorie">sub Category:</label><br />
                            <select value={product.sousCategorie.idSousCat} name='id_souscat' required>
                                <option value="">select</option>
                                {filteredSubcategories.map((sousCategorie, index) => (
                                    <option key={index} value={product.sousCategorie.idSousCat} selected={sousCategorie.idSousCat === product.sousCategorie.idSousCat}>
                                        {sousCategorie.nomSousCat}
                                    </option>
                                ))}
                            </select>

                            <br />
                            <label htmlFor="name">Name :</label><br />
                            <input type="text" id="name" name="nom_prod" placeholder="" value={product.nom_prod} onChange={handleInputChange} required />
                            <p>Entrez le nom du produit avec les détails importants tels que le modèle, la marque et les caractéristiques clés example: Samsung Galaxy m62 (8go 128) android , T-shirt pour Homme Standard Blanc-Noir</p>
                            <br />
                            <label htmlFor="marque">brand:</label><br />
                            <input type="text" name="marque" placeholder="" value={product.marque}
                                onChange={handleInputChange}
                                required />
                            <br />
                            <label htmlFor="model">Model  :</label><br />
                            <input type="text" name="modele" placeholder="" value={product.modele} onChange={handleInputChange} required />
                            <p>Exemple :  Galaxy S21 Ultra</p>
                            <br />

                            <label htmlFor="size">size ::</label><br />
                            <input type="text" name="size" placeholder="" value={product.size} onChange={handleInputChange} />
                            <p>Exemple :  S,M,XL</p>
                            <label htmlFor="description">Description :</label><br />
                            <textarea type="text" name="description_prod" value={product.description_prod} onChange={handleInputChange} placeholder="" />
                            <br />

                            <label htmlFor="fiche">Technical infos *:</label><br />
                            <textarea type="text" name="fiche_tech" value={product.fiche_tech} onChange={handleInputChange} 
                            placeholder="" required />
                            <br />
                            <label htmlFor="Mote">Keywords :</label><br />
                            <input type="text" name="motCle" value={product.motCle} onChange={handleInputChange} required />
                            
                            <br />
                            <label htmlFor="quantite">Quantity  :</label><br />
                            <input type="number" name="stock" placeholder="" min={1} value={product.stock} onChange={handleInputChange} required />
                            <br />
                            <label htmlFor="prix_prod">Price :</label><br />
                            <input type="number" name="prix_prod" placeholder="" min={1} value={product.prix_prod} onChange={handleInputChange} required /><span>DA</span>
                            <br />
                            <label htmlFor="prix_promo">Promotional Price :</label><br />
                            <input type="number" name="prix_promo" placeholder="" value={product.prix_promo} onChange={handleInputChange} /><span>DA</span>
                            <br />

                            <hr />
                            
                            <hr />
                           
                            <div className="btnFormulaireProduit">
                                <button type="button" onClick={annuler}>
                                    <span>cancel</span>
                                </button>
                                <button type="submit">
                                    <span>update</span>
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="fog-overlay "><div class="lds-spinner"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div></div>
                    )}
                </div>
            </div>

        </>
    )
}
export default ModifierProduit;
