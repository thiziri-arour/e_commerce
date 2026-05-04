import React, { useContext } from 'react'
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as regularHeart, faStar as faStarR } from '@fortawesome/free-regular-svg-icons'
import { faStar } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import HeaderVendeur from './comp/header';
import { useParams } from 'react-router-dom';
import axios from 'axios'
import Footer from './../PagesClient/comp/footer';
import { AuthContext } from '../helpers/AuthContext';
import { useNavigate } from 'react-router';



export default function ProduitMagasin() {




    const { authState = {} } = useContext(AuthContext);



    useEffect(() => {
        let images = document.querySelectorAll(".imgs-produit img");
        let mainImage = document.querySelector(".img-produit img");
        images.forEach(image => {
            image.addEventListener("click", function () {
                images.forEach(img => img.classList.remove("active"));
                mainImage.src = this.src;
                this.classList.add("active");
            });
        });
    },);
    //changer les tailles 
    useEffect(() => {
        const handleTailleClick = (event) => {
            const tailles = document.querySelectorAll('.box-produit-right-p3 div p');
            tailles.forEach((taille) => taille.classList.remove('active'));
            event.target.classList.add('active');
        };

        const tailles = document.querySelectorAll('.box-produit-right-p3 div p');
        tailles.forEach((taille) => {
            taille.addEventListener('click', handleTailleClick);
        });

        return () => {
            tailles.forEach((taille) => {
                taille.removeEventListener('click', handleTailleClick);
            });
        };
    }, []);
    // 

    // information du produit
    const { id_prod } = useParams();
    localStorage.setItem('ProductData', id_prod);

    const [product, setProduct] = useState({});
    const [isInCart, setIsInCart] = useState(
        authState.status === true && product && product[0] ? true : false
    );
    const [productImg, setProductImg] = useState({});
    const idProd = localStorage.getItem('ProductData');
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/produit/${idProd}`);

                const productData = response.data;
                const filteredData = response.data.filter(item => item[1].type === 'principale');
                setProduct(productData);
                setProductImg(filteredData)
            } catch (error) {
                console.error('Error fetching product:', error);
            }
        };

        fetchProduct();

    }, [id_prod, product]);




    //console.log(product)
    // ...
    const renderStars = () => {
        const rating = Math.round(product[0][0].note_evals);
        const stars = [];

        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars.push(<FontAwesomeIcon key={i} icon={faStar} className='icon-star' />);
            } else {
                stars.push(<FontAwesomeIcon key={i} icon={faStarR} className='icon-star' />);
            }
        }

        return stars;
    };



    useEffect(() => {
        let elements = document.querySelectorAll(".elemMag");
        elements[0].classList.add("active");
    }, []);
    //les resultats du evaluation
    const [listEvaluations, setListEvaluations] = useState([]);
    const [evaluationCounts, setEvaluationCounts] = useState({
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        total: 0,
    });

    useEffect(() => {
        const fetchEvaluations = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/evaluation/${idProd}`);
                setListEvaluations(response.data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchEvaluations();
    }, [product]);

    useEffect(() => {
        const counts = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
            total: 0,
        };

        listEvaluations.forEach((evaluation) => {
            const { note } = evaluation;
            if (note >= 1 && note <= 5) {
                counts[note] += 1;
                counts.total += 1;
            }

        });

        setEvaluationCounts(counts);
    }, [listEvaluations]);
    //Commenter
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState({
        produit: {
            id_prod: idProd,
        },
        utilisateur: {
            id: authState.id,
        },
        texte: "",
    });


    const fetchComments = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/commenter/${id_prod}`);
            setComments(response.data);
            document.querySelector("#comm").value = "";
        } catch (error) {
            console.error('Error fetching comments:', error);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [id_prod]);

    const createCommentaire = async (content) => {
        if (!newComment.utilisateur.id) {
            window.alert("Tu dois te connecter pour commanter.");
            return;
        }
        try {
            const response = await axios.post('http://localhost:8080/commenter', newComment);
            console.log('Commentaire created successfully:', response.data);
            fetchComments();

        } catch (error) {
            console.error('Error creating commentaire:', error);
        }
    };
    //console.log(newComment)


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
    // signaler 
    const [showButton, setShowButton] = useState({});

    const signaleClient = (id, commentId) => {
        const confirmMessage = "Voulez-vous vraiment signaler ce client ?";
        if (window.confirm(confirmMessage)) {
            // Signal the product
            axios.put(`http://localhost:8080/signalerClient/${id}`)
                .then(response => {
                    console.log('Product signaled successfully');
                    setShowButton(prevState => ({
                        ...prevState,
                        [commentId]: !prevState[commentId]
                    }));
                })
                .catch(error => {
                    console.error('Error signaling product:', error);
                });
        }
    };


    const handleDotIconClick = (commentId) => {
        setShowButton(prevState => ({
            ...prevState,
            [commentId]: !prevState[commentId]
        }));
    };


    console.log(product)
    return (
        <>
            <HeaderVendeur />
            {product && product[0] && (
                <>
                    <div className="box-produit">
                        <div className="box-produit-left">
                            <div className="imgs-produit">
                                {product && Array.isArray(product) && (
                                    product.map((item, index) => (
                                        <img key={index} src={item[1].imageURL} alt="" />
                                    ))
                                )}

                            </div>
                            <div className="img-produit">
                                <img src={product?.[0]?.[1]?.imageURL} alt="" />
                            </div>
                        </div>
                        <div className="box-produit-right">
                            <div className="box-produit-right-p1">
                                <h3>
                                    {product?.[0]?.[0]?.nom_prod}
                                </h3>
                                <br />
                                <div className="produit-star">
                                    {renderStars()}
                                </div>
                            </div>
                            <hr style={{ marginInline: 0 }} />
                            <div className="box-produit-right-p2">
                                {product?.[0]?.[0]?.prix_promo !== 0 && (
                                    <p className="new" id="prix_promo">{product?.[0]?.[0]?.prix_promo} DA</p>
                                )}
                                <p className="new" id="prix" style={{ textDecoration: product?.[0]?.[0]?.prix_promo === 0 ? 'none' : 'line-through' }}>
                                    {product?.[0]?.[0]?.prix_prod} DA
                                </p>
                                {product?.[0]?.[0]?.prix_promo !== 0 && (
                                    <span style={{ transform: 'translate(150%, -150%)' }} className="pourcentage">
                                        {`-${Math.floor(100 - (product[0][0].prix_promo / product[0][0].prix_prod * 100))}%`}
                                    </span>
                                )}                    </div>
                            <hr style={{ marginInline: 0 }} />
                            <div className="box-produit-right-p3">
                                {product[0][0].size && product[0][0].size.length > 0 && (
                                    <>
                                        <h4>size :</h4>
                                        <div>
                                            {product[0][0].size.split(',').map((size, index) => (
                                                <p key={index}>{size.trim()}</p>
                                            ))}
                                        </div>
                                    </>
                                )}
                                <p>
                                    <FontAwesomeIcon
                                        icon={faCircleExclamation}
                                        className='icon-exclamation'
                                    />{' '}
                                    Remaining Quantity: {product?.[0]?.[0]?.stock}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='box-produit-suit'>
                        <div className=''>
                            <h3>Details:</h3>
                           
                            <p>{product[0][0].description_prod}</p>
                        </div>
                        <div className='box-produit-suit'>
                            <h3>tech info :</h3>
                           
                            <ul style={{ marginLeft: "1em" }}>
                                {product[0][0].fiche_tech.replace(/^\*/, '').split('*').map((line, index) => (
                                    <li key={index}>{line.trim()}</li>
                                ))}
                            </ul>
                        </div>
                  
                    </div >
                </>
            )}
            <Footer />
        </>
    )
}  