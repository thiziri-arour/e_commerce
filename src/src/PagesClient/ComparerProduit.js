import React from 'react'
import { useContext, useState, useEffect } from 'react';
import Header from './comp/header';
import { useParams } from 'react-router-dom';
import axios from 'axios'
import { AuthContext } from '../helpers/AuthContext';
import Footer from './comp/footer';



export default function ComparerProduit() {

    const { authState = {} } = useContext(AuthContext);
    const { id_prod } = useParams();
    localStorage.setItem('comparerProduitId', id_prod);
    const [productImg, setProductImg] = useState([]);
    const idProd = localStorage.getItem('comparerProduitId');
    const DEFAULT_PRODUCT_IMAGE_URL = 'http://res.cloudinary.com/dosaz9hwm/image/upload/v1686283330/E-commerce/nhjr5cqgb4cynm6wisux.png';

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/produit/${idProd}`);
                const filteredData = response.data.filter(item => item[1].type === 'principale');
                setProductImg(filteredData);
                console.log(response);
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        };

        fetchProduct();
    }, [idProd]);

    console.log(idProd);
    // all product

    const [allProduct, setAllProduct] = useState([]);
    useEffect(() => {
        const fetchAllProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/produitsWithImg`);
                const filteredData = response.data.filter(item => item[1].type === 'principale');
                setAllProduct(filteredData);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchAllProduct();
    }, []);
    console.log(allProduct)
    const [selectedProductId, setSelectedProductId] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);


    const handleProductChange = (event) => {
        setSelectedProductId(event.target.value);
        console.log(event.target.value)
    };
    // useEffect(() => {
    //     const filteredProducts = allProduct.filter(product => product[0].id_prod == !selectedProductId);
    //     const product = filteredProducts.length > 0 ? filteredProducts[0] : null;
    //     console.log(product);
    //     setSelectedProduct(product);
    // }, [selectedProductId, allProduct]);
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/produit/${selectedProductId}`);
                const filteredData = response.data.filter(item => item[1].type === 'principale');
                setSelectedProduct(filteredData);
                console.log(response);
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        };

        fetchProduct();
    }, [selectedProductId, allProduct]);
    console.log(selectedProductId)

    return (
        <>
            <Header />
            <div className='box_comparer'>
                <div className='box_comparer_left'>
                    <h1>{productImg[0]?.[0]?.nom_prod}</h1>
                    <div>
                        <img src={productImg[0]?.[1]?.imageURL} alt='' /><br />
                        <label htmlFor="name">Nom :</label><br />
                        <input type="text" id="name" name="nom_prod" placeholder="Nom du produit" value={productImg[0]?.[0]?.nom_prod} readOnly />
                        <br />
                        <label htmlFor="marque">Marque :</label><br />
                        <input type="text" name="marque" placeholder="La marque du produit" value={productImg[0]?.[0]?.marque} readOnly />
                        <br />
                        <label htmlFor="model">Modèle :</label><br />
                        <input type="text" name="modele" placeholder="Le modèle du produit" value={productImg[0]?.[0]?.modele} readOnly />
                        <br />
                        <label htmlFor="size">Taille :</label><br />
                        <input type="text" name="size" placeholder="Les tailles disponibles" value={productImg[0]?.[0]?.size} readOnly />
                        <br />
                        <label htmlFor="description">Description du produit :</label><br />
                        <textarea type="text" name="description_prod" value={productImg[0]?.[0]?.description_prod} readOnly />
                        <br />
                        <label htmlFor="fiche">Fiche Technique :</label><br />
                        <textarea type="text" name="fiche_tech" value={productImg[0]?.[0]?.fiche_tech} readOnly />
                        <br />
                        <label htmlFor="Mote">Mote clés :</label><br />
                        <input type="text" name="motCle" value={productImg[0]?.[0]?.motCle} readOnly />
                        <br />
                        <label htmlFor="quantite">Quantité :</label><br />
                        <input type="number" name="stock" placeholder="1" min={1} value={productImg[0]?.[0]?.stock} readOnly />
                        <br />
                        <label htmlFor="prix_prod">Prix :</label><br />
                        <input type="number" name="prix_prod" placeholder="1" min={1} value={productImg[0]?.[0]?.prix_prod} readOnly /><span>DA</span>
                        <br />
                        <label htmlFor="prix_promo">Prix Promo * :</label><br />
                        <input type="number" name="prix_promo" placeholder="0" value={productImg[0]?.[0]?.prix_promo} readOnly /><span>DA</span>
                        <br />
                    </div>
                </div>

                <div className='vertical_line'></div>
                <div className='box_comparer_left'>
                    <select value={selectedProductId} onChange={handleProductChange}>
                        <option value="">Select a product</option>
                        {allProduct.map((product, index) => (
                            <option key={index} value={product[0].id_prod}>
                                {product[0].nom_prod}
                            </option>
                        ))}
                    </select>
                    {selectedProduct ? (
                        <div>
                            <img src={selectedProduct[0][1].imageURL} alt='' /><br />
                            <label htmlFor="name">Nom :</label><br />
                            <input type="text" id="name" name="nom_prod" placeholder="Nom du produit" value={selectedProduct[0][0].nom_prod} readOnly />
                            <br />
                            <label htmlFor="marque">Marque :</label><br />
                            <input type="text" name="marque" placeholder="La marque du produit" value={selectedProduct[0][0].marque} readOnly />
                            <br />
                            <label htmlFor="model">Modèle :</label><br />
                            <input type="text" name="modele" placeholder="Le modèle du produit" value={selectedProduct[0][0].modele} readOnly />
                            <br />
                            <label htmlFor="size">Taille :</label><br />
                            <input type="text" name="size" placeholder="Les tailles disponibles" value={selectedProduct[0][0].size} readOnly />
                            <br />
                            <label htmlFor="description">Description du produit :</label><br />
                            <textarea type="text" name="description_prod" value={selectedProduct[0][0].description_prod} readOnly />
                            <br />
                            <label htmlFor="fiche">Fiche Technique :</label><br />
                            <textarea type="text" name="fiche_tech" value={selectedProduct[0][0].fiche_tech} readOnly />
                            <br />
                            <label htmlFor="Mote">Mote clés :</label><br />
                            <input type="text" name="motCle" value={selectedProduct[0][0].motCle} readOnly />
                            <br />
                            <label htmlFor="quantite">Quantité :</label><br />
                            <input type="number" name="stock" placeholder="1" min={1} value={selectedProduct[0][0].stock} readOnly />
                            <br />
                            <label htmlFor="prix_prod">Prix :</label><br />
                            <input type="number" name="prix_prod" placeholder="1" min={1} value={selectedProduct[0][0].prix_prod} readOnly /><span>DA</span>
                            <br />
                            <label htmlFor="prix_promo">Prix Promo * :</label><br />
                            <input type="number" name="prix_promo" placeholder="0" value={selectedProduct[0][0].prix_promo} readOnly /><span>DA</span>
                            <br />
                        </div>
                    ) : (
                        <div>
                            <img src={DEFAULT_PRODUCT_IMAGE_URL} alt='' /><br />
                            <label htmlFor="name">Nom :</label><br />
                            <input type="text" id="name" name="nom_prod" placeholder="Nom du produit" readOnly />
                            <br />
                            <label htmlFor="marque">Marque :</label><br />
                            <input type="text" name="marque" placeholder="La marque du produit" readOnly />
                            <br />
                            <label htmlFor="model">Modèle :</label><br />
                            <input type="text" name="modele" placeholder="Le modèle du produit" readOnly />
                            <br />
                            <label htmlFor="size">Taille :</label><br />
                            <input type="text" name="size" placeholder="Les tailles disponibles" readOnly />
                            <br />
                            <label htmlFor="description">Description du produit :</label><br />
                            <textarea type="text" name="description_prod" readOnly />
                            <br />
                            <label htmlFor="fiche">Fiche Technique :</label><br />
                            <textarea type="text" name="fiche_tech" readOnly />
                            <br />
                            <label htmlFor="Mote">Mote clés :</label><br />
                            <input type="text" name="motCle" readOnly />
                            <br />
                            <label htmlFor="quantite">Quantité :</label><br />
                            <input type="number" name="stock" placeholder="1" min={1} readOnly />
                            <br />
                            <label htmlFor="prix_prod">Prix :</label><br />
                            <input type="number" name="prix_prod" placeholder="1" min={1} readOnly /><span>DA</span>
                            <br />
                            <label htmlFor="prix_promo">Prix Promo * :</label><br />
                            <input type="number" name="prix_promo" placeholder="0" readOnly /><span>DA</span>
                            <br />
                        </div>
                    )
                    }
                </div>
            </div>

            <Footer />
        </>
    )
}
