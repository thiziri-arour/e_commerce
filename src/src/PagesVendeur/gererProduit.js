import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import HeaderVendeur from './comp/header.js';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faLockOpen, faTrashAlt, faCirclePlus, faSearch, faAngleDown, faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import '../cssfiles/styleMagasin.css';
import { Link } from 'react-router-dom';
import Footer from './../PagesClient/comp/footer';
import { AuthContext } from '../helpers/AuthContext';
import { useNavigate } from 'react-router';

export default function GererProduits() {
    const navigate = useNavigate();
    const { authState } = useContext(AuthContext);
    const [currentUser, setCurrentUser] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [produits, setProduits] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortingOption, setSortingOption] = useState("Tous les produits");

    const storedMagasinData = localStorage.getItem('magasinData');
    const [magasin, setMagasin] = useState(
        storedMagasinData ? JSON.parse(storedMagasinData) : []
    );

    useEffect(() => {
        loadProduitss();
    }, []);

    const loadProduitss = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/produits/${magasin.idMag}`);
            const filteredData = result.data.filter(item => item[1].type === 'principale');
            setProduits(filteredData);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSortingOptionChange = (e) => {
        setSortingOption(e.target.value);
    };

    const sortedProduits = produits.slice().sort((a, b) => {
        if (sortingOption === "Trier par date") {
            return new Date(b[0].dateCreation) - new Date(a[0].dateCreation);
        } else if (sortingOption === "Trier par prix") {
            return b[0].prix_prod - a[0].prix_prod;
        } else if (sortingOption === "Trier par évaluation") {
            return b[0].note_evals - a[0].note_evals;
        } else if (sortingOption === "Trier par signal") {
            return b[0].nb_signalProd - a[0].nb_signalProd;
        }
        return 0; // Default sorting: "Tous les produits"
    });

    const deleteProduit = async (id_prod) => {
        const confirmed = true;
        if (confirmed) {
            await axios.delete(`http://localhost:8080/produit/${id_prod}`);
            loadProduitss();
        }
    };
    const handleAddPoints = async () => {
        try {
            console.log('authState.magasinId:', authState.magasinId);
            if (authState.magasinId) {
                const pointsToAdd = 10;
                const response = await axios.put(`http://localhost:8080/magasin/${authState.magasinId}/addPoints`, { points: pointsToAdd });
                console.log('Points added successfully:', response.data);
            } else {
                console.error('Magasin ID is not available in the authState');
            }
        } catch (error) {
            console.error('Error adding points:', error);
        }
    };
    useEffect(() => {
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
            <div style={{ minHeight: "400px" }}>
                <div className="box-utilisateur">
                    <div className="header-box">
                        <select value={sortingOption} onChange={handleSortingOptionChange}>
                        <option value="Tous les produits">All Products</option>
                        <option value="Trier par date">Sort by Date</option>
                        <option value="Trier par prix">Sort by Price</option>
                        <option value="Trier par évaluation">Sort by Rating</option>
                        <option value="Trier par signal">Sort by Signal</option>

                        </select>
                        <form id="search-util">
                            <input type="search" id="site-search" placeholder="search" name="" value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)} />
                            <button type="submit">
                                <FontAwesomeIcon icon={faSearch} />
                            </button>
                        </form>
                        <div>
                        <div>
    <Link to="/AjouterProduit" onClick={handleAddPoints}>
        <button
            style={{ backgroundColor: 'red', border: 'none', color: 'white', padding: '10px 20px', borderRadius: '5px' }}
        >
            Add a product
        </button>
    </Link>
</div>
                        </div>

                    </div>
                    <table>
                        <thead>
                            <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Promotional Price</th>
                            <th>Rating</th>
                            <th>Number of Signals</th>
                            <th>Delete</th>
                            <th>Edit</th>

                            </tr>
                        </thead>
                        <tbody>
                            {sortedProduits
                                .filter((produit) => produit[0].nom_prod.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map((produit, index) => (
                                    <tr key={index}>
                                        <td>
                                            <img src={produit[1].imageURL} alt={produit[0].nom_prod} style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                                        </td>
                                        <td>{produit[0].nom_prod}</td>
                                        <td>{produit[0].stock}</td>
                                        <td>{produit[0].prix_prod}</td>
                                        <td>{produit[0].prix_promo}</td>
                                        <td>{produit[0].note_evals}</td>
                                        <td>{produit[0].nb_signalProd}</td>
                                        <td>
                                            <FontAwesomeIcon icon={faTrashAlt} className='icontable' onClick={() => deleteProduit(produit[0].id_prod)} />
                                        </td>
                                        <td style={{ display: "table-cell" }}>
                                            <Link to={`/ModifierProduit/${produit[0].id_prod}`} style={{ display: "block" }}>
                                                <FontAwesomeIcon icon={faEdit} className='icontable' />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    <div className="next">
                        <FontAwesomeIcon icon={faAngleLeft} />
                        <p>1/1</p>
                        <FontAwesomeIcon icon={faAngleRight} />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
