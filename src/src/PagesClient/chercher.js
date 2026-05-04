import React, { useEffect, useState } from 'react'
import Header from './comp/header'
import { Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleArrowRight, faStar } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import Footer from './comp/footer';

export default function Chercher() {


    //chercher 
    const { searchQuery } = useParams();
    useEffect(() => {
        console.log(searchQuery);
    }, [searchQuery]);
    const [produits, setProduits] = useState([]);
    useEffect(() => {
        loadProduits();
    }, [searchQuery]);

    const loadProduits = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/produits/search/${searchQuery}`);
            const filteredData = result.data.filter(item => item[1].type === 'principale');
            setProduits(filteredData);
        } catch (error) {
            console.error(error);
        }
    };
    console.log(produits)

    // liste sousCategorie
    const [sousCategorie, setSousCategorie] = useState([]);
    useEffect(() => {
        loadSousCategorie();
    }, []);

    const loadSousCategorie = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/listSousCaregorie`);
            setSousCategorie(result.data);
        } catch (error) {
            console.error(error);
        }
    };
    console.log(sousCategorie)
    //liste marque
    const [marque, setMarque] = useState([]);
    useEffect(() => {
        loadMarque();
    }, []);

    const loadMarque = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/listMarque`);
            setMarque(result.data);
        } catch (error) {
            console.error(error);
        }
    };
    console.log(marque)
    //liste taille
    const [taille, setTaille] = useState([]);
    useEffect(() => {
        loadTaille();
    }, []);

    const loadTaille = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/listTaille`);
            const combinedArray = Array.from(new Set(result.data.flatMap(item => item.split(','))));
            setTaille(combinedArray);
        } catch (error) {
            console.error(error);
        }
    };
    // trier par 
    const [triType, setTriType] = useState('default');

    const handleSorting = (e) => {
        const selectedOption = e.target.value;
        let sortedProduits = [...produits];

        switch (selectedOption) {
            case 'prix-croissant':
                sortedProduits.sort((a, b) => {
                    // Sort by prix_promo if available, otherwise sort by prix_prod
                    const prixA = a?.[0]?.prix_promo !== 0 ? a?.[0]?.prix_promo : a?.[0]?.prix_prod;
                    const prixB = b?.[0]?.prix_promo !== 0 ? b?.[0]?.prix_promo : b?.[0]?.prix_prod;
                    return prixA - prixB;
                });
                break;

            case 'prix-decroissant':
                sortedProduits.sort((a, b) => {
                    // Sort by prix_promo if available, otherwise sort by prix_prod
                    const prixA = a?.[0]?.prix_promo !== 0 ? a?.[0]?.prix_promo : a?.[0]?.prix_prod;
                    const prixB = b?.[0]?.prix_promo !== 0 ? b?.[0]?.prix_promo : b?.[0]?.prix_prod;
                    return prixB - prixA;
                });
                break;

            case 'evaluations':
                sortedProduits.sort((a, b) => b?.[0]?.note_evals - a?.[0]?.note_evals);
                break;

            default:
                sortedProduits.sort((a, b) => a?.[0]?.id_prod - b?.[0]?.id_prod);
                break;
        }

        setProduits(sortedProduits);
        setTriType(selectedOption);
    };


    // filtrer
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const [selectedMarque, setSelectedMarque] = useState(null);
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [selectedDiscount, setSelectedDiscount] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);

    const getDiscountPercentage = (produit) => {
        if (produit?.prix_promo === 0) {
            return 0;
        } else {
            return Math.floor(100 - (produit.prix_promo / produit.prix_prod * 100));
        }
    };

    const filteredProducts = produits.filter(produit => {
        const isSubcategoryMatch = !selectedSubcategory || produit[0].sousCategorie.nomSousCat === selectedSubcategory;
        const isBrandMatch = !selectedMarque || produit[0].marque === selectedMarque;
        const price = produit?.[0]?.prix_promo !== 0 ? produit?.[0]?.prix_promo : produit?.[0]?.prix_prod;
        const isPriceRangeMatch = (!minPrice || price >= minPrice) && (!maxPrice || price <= maxPrice);
        const isDiscountMatch = getDiscountPercentage(produit[0]) >= selectedDiscount;
        const isSizeMatch = !selectedSize || produit[0].size.includes(selectedSize);
        return isSubcategoryMatch && isBrandMatch && isPriceRangeMatch && isDiscountMatch && isSizeMatch;
    });
    const handleMinPriceChange = (event) => {
        setMinPrice(parseFloat(event.target.value));
        console.log(parseFloat(event.target.value))
    };

    const handleMaxPriceChange = (event) => {
        setMaxPrice(parseFloat(event.target.value));
        console.log(parseFloat(event.target.value))
    };


    const handleDiscountChange = (event) => {
        setSelectedDiscount(parseFloat(event.target.value));
    };
    const handleSizeClick = (size) => {
        if (selectedSize === size) {
            setSelectedSize(null);
        } else {
            setSelectedSize(size);
        }
    };
    return (
        <>
            <Header />
            <div id="box-chercher">
             
                <div className="trier" >
                    <select name="trier par" className="trier-par" value={triType} onChange={handleSorting}>
                        <option value="default">Trier par : Tous les produits</option>
                        <option value="prix-croissant">Trier par : Prix croissant</option>
                        <option value="prix-decroissant">Trier par : Prix décroissant</option>
                        <option value="evaluations">Trier par : Les plus évalués</option>
                    </select>
                    <br /><br />
                    <div id="produits-recherche">
                        {filteredProducts.length === 0 ?
                            (
                                <p style={{
                                    "margin": "7em",
                                    "color": "#00000094"
                                }}>No results found.</p>
                            ) : (filteredProducts.map((produit, index) => (
                                <Link key={index} to={`/Produit/${produit[0].id_prod}`} className="produit">
                                    <p className="star"><FontAwesomeIcon icon={faStar} />{produit[0].note_evals}</p>
                                    <img src={produit[1].imageURL} alt="" />
                                    <p className='nomProd'>{produit[0].nom_prod}</p>
                                    {produit?.[0]?.prix_promo !== 0 && (
                                        <p className="new" id="prix_promo">{produit?.[0]?.prix_promo} DA</p>
                                    )}
                                    <p
                                        className="new"
                                        id="prix"
                                        style={{ textDecoration: produit?.[0]?.prix_promo === 0 ? 'none' : 'line-through' }}
                                    >
                                        {produit[0]?.prix_prod} DA
                                    </p>
                                    {produit?.[0]?.prix_promo !== 0 && (
                                        <span style={{ transform: 'translate(150%, -150%)' }} className="pourcentage">
                                            {`-${Math.floor(100 - (produit[0].prix_promo / produit[0].prix_prod * 100))}%`}
                                        </span>
                                    )}
                                </Link>
                            )))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
