import React from 'react'
import { useContext, useState, useEffect } from 'react';
import Header from './comp/header';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart as solidHeart } from '@fortawesome/free-solid-svg-icons'
import { faHeart as regularHeart, faStar as faStarR } from '@fortawesome/free-regular-svg-icons'
import { faStar, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { Link, useParams } from 'react-router-dom';
import axios from 'axios'
import { AuthContext } from '../helpers/AuthContext';
import Footer from './comp/footer';




export default function Produit() {

    const { authState = {} } = useContext(AuthContext);
    const [buttonClicked, setButtonClicked] = useState(false);
    const [selectedSize, setSelectedSize] = useState('');

    //Ajouter au panier
    const addToCart = async () => {

        setButtonClicked(true);

        try {
            if (authState.status === true) {
                // Get the user's cart

                const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                const cart = cartResponse.data;

                // Check if the product is already in the cart
                const articleResponse = await axios.get(`http://localhost:8080/CheckIfInCart/${cart.id_panier}/${product[0][0].id_prod}`);
                const article = articleResponse.data;
                console.log("iiiiiiiiiiiiiiiiiiii" + article)
                setIsInCart(article !== "");

                if (!article) {
                    // Create the article object
                    const article = {
                        panier: cart,
                        produit: product[0][0],
                        quantite: quantity,
                        size: selectedSize
                    };

                    // Add the article to the cart
                    await axios.post('http://localhost:8080/ArticlePanier', article);
                    // Show success message or perform any additional actions
                    console.log('Product added to cart successfully!');
                }
            } else {
                // Handle the case when the user is not authenticated
                alert("log in first!");
            }
        } catch (error) {
            console.error('Error adding product to cart:', error);
        }
    };

    const [quantity, setQuantity] = useState(1);

    function handleQuantityChange(change) {
        if (change === 'increment') {
            setQuantity(prevQuantity => prevQuantity + 1);
        } else if (change === 'decrement' && quantity > 1) {
            setQuantity(prevQuantity => prevQuantity - 1);
        }
    }
    const [like, setLike] = useState(false);

    const handleLike = () => {
        setLike(!like);
    };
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

    const handleTailleClick = (event) => {
        const tailles = document.querySelectorAll('.box-produit-right-p3 div p');
        tailles.forEach((taille) => taille.classList.remove('active'));
        event.target.classList.add('active');
        setSelectedSize(event.target.innerText);
    };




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

    useEffect(() => {
        const checkIfInCart = async () => {
            try {
                if (authState.status === true) {
                    // Get the user's cart

                    const cartResponse = await axios.get(`http://localhost:8080/PanierUser/${authState.id}`);
                    const cart = cartResponse.data;

                    // Check if the product is already in the cart
                    const articleResponse = await axios.get(`http://localhost:8080/CheckIfInCart/${cart.id_panier}/${product[0][0].id_prod}`);
                    const article = articleResponse.data;
                    console.log("iiiiiiiiiiiiiiiiiiii" + article)
                    setIsInCart(article !== "");
                }
            } catch (error) {
                console.error('Error checking cart:', error);
            }
        };

        checkIfInCart();
    }, [authState.id, product]);

    useEffect(() => {
        if (authState.status === true && product && product[0]) {
            setIsInCart(true);
        }
    }, [authState.status, product]);
    //Evaluer

    const [evaluation, setEvaluation] = useState({
        produit: {
            id_prod: idProd,
        },
        utilisateur: {
            id: authState.id,
        },
        note: 0,
    });


    useEffect(() => {
        const submitEvaluation = async () => {
            console.log(evaluation);
            try {
                if (authState.status === true) {
                    await axios.post("http://localhost:8080/evaluer", evaluation);
                    alert("thanks for rating the product");
                    await axios.put(`http://localhost:8080/updateCredit/${authState.id}`, { credit: 5 });

                } else {
                    // Handle the case when the user is not authenticated
                    alert("Vous devez vous connecter pour evaluer ce produit !");
                }
            } catch (error) {
                console.log(error);
            }
            await axios.put(`http://localhost:8080/moyEval/${product[0][0].id_prod}`)
        };

        if (evaluation.produit.id_prod && evaluation.utilisateur.id && evaluation.note !== 0) {
            submitEvaluation();
        }
    }, [evaluation]);

    const onInputChange = (rating) => {
        if (authState.status === false) {
            alert("log in first!");

        } else {
            const newEvaluation = {
                ...evaluation,
                note: rating,
            };
            setEvaluation(newEvaluation);
        }


    };
    const handleStarClick = (event, rating) => {
        event.preventDefault();
        onInputChange(rating);
    };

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
    // console.log(listEvaluations.length)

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
        } catch (error) {
            console.error('Error fetching comments:', error);
        }
    };

    useEffect(() => {
        fetchComments();
    }, [id_prod]);

    const createCommentaire = async () => {
        try {
          if (!authState.id) {
            window.alert("Log in first");
            return;
          }
      
          const response = await axios.post(`http://localhost:8080/api/commentaires/add/${id_prod}/${authState.id}`, {
            texte: newComment.texte,
          });
          console.log('Thanks for leaving a comment', response.data);
          await axios.put(`http://localhost:8080/updateCredit/${authState.id}`, { credit: 10 });
          fetchComments();
        } catch (error) {
          console.error('Error occurred while creating a comment:', error);
        }
      };
    // console.log(newComment)
    //Signaler produit
    const signalProduct = () => {
        if (!authState.id) {
            window.alert("log in first");
            return;
        }
        const confirmed = window.confirm('are you sure');

        if (confirmed) {
            axios.put(`http://localhost:8080/signalerProduit/${id_prod}`)
                .then(response => {
                    console.log('thanks for sending this to us');
                })
                .catch(error => {
                    console.error('Error happened', error);
                });
        }
    };
    return (
        <>
            <Header />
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
                                {productImg && productImg[0] && (
                                    <img src={productImg[0][1].imageURL} alt="" />
                                )}
                            </div>

                        </div>
                        <div className="box-produit-right">
                            <div className="box-produit-right-p1">
                                <h3>
                                    {product[0][0].nom_prod}
                                    <FontAwesomeIcon icon={like ? solidHeart : regularHeart} onClick={handleLike} className='icon-heart' />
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
                                )}
                                <h3>Magasin: <Link to={`/Magasin/${product?.[0]?.[0]?.magasin.idMag}`} style={{ color: "#978ceb" }}>{product?.[0]?.[0]?.magasin.nomMag}</Link></h3>

                            </div>

                            <hr style={{ marginInline: 0 }} />
                            <div className="box-produit-right-p3">
                                {product[0][0].size && product[0][0].size.length > 0 && (
                                    <>
                                        <h4>OPTIONS DISPONIBLES</h4>
                                        <h4>Taille :</h4>
                                        <div>
                                            {product[0][0].size.split(',').map((size, index) => (
                                                <p key={index} onClick={handleTailleClick}>{size.trim()}</p>
                                            ))}
                                        </div>
                                    </>
                                )}
                                <p>
                                    <FontAwesomeIcon icon={faCircleExclamation} className='icon-exclamation' /> Quantité restante: {product[0][0].stock}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
    <button className='signal' style={{ paddingBottom: "0.8rem", marginRight: "10px",backgroundColor:"grey" }} onClick={signalProduct}>
        Signaler le produit
    </button>
    <button className="btn2 minusButton" onClick={() => handleQuantityChange('decrement')} style={{ marginRight: "10px" }}>
        -
    </button>
    <span>{quantity}</span>
    <button
        className="btn2 plusButton"
        onClick={() => handleQuantityChange('increment')}
        style={{
            cursor: quantity >= product[0][0].stock ? "not-allowed" : "pointer",
            marginRight: "10px"
        }}
        disabled={quantity >= product[0][0].stock}
        title={quantity >= product[0][0].stock ? "Hors stock" : ""}
    >
        +
    </button>
    <button className="btn1" onClick={addToCart} style={{ cursor: buttonClicked ? 'not-allowed' : 'pointer' }} title={buttonClicked ? "Vous avez déjà ajouté ce produit au panier" : ""}>
        Ajouter au panier
    </button>
</div>

                                
                            </div>
                        </div>
                    </div>
                    <div className='box-produit-suit'>
                        <div className=''>
                            <h3>Détails</h3>
                            <hr />
                            <p>{product[0][0].description_prod}</p>
                        </div>
                        <div className=''>
                            <h3>Fiche technique</h3>
                            <hr />
                            <p>{product[0][0].fiche_tech}</p>
                        </div>
                        <div className=''>
                            <h3>Avis clients</h3>
                            <hr />
                            <div className='box-avis-client'>
                                <div className='box-evaluer'>
                                    <div className='box-evaluer-left'>
                                        <div>
                                            <h3><span>{product[0][0].note_evals}</span>/5</h3>
                                            {renderStars()}

                                        </div>
                                        <ul>
                                            <li>
                                                5
                                                <FontAwesomeIcon icon={faStar} className='icon-star' style={{ marginLeft: "3px" }} />
                                                <span style={{ marginLeft: "3px" }} >({evaluationCounts[5]})</span>
                                                <div className='bar'>
                                                    <div className='sous-bar' style={{ width: `${(evaluationCounts[5] / evaluationCounts.total) * 100}%` }}>.</div>
                                                </div>
                                            </li>
                                            <li>
                                                4
                                                <FontAwesomeIcon icon={faStar} className='icon-star' style={{ marginLeft: "3px" }} />
                                                <span style={{ marginLeft: "3px" }} >({evaluationCounts[4]})</span>
                                                <div className='bar'>
                                                    <div className='sous-bar' style={{ width: `${(evaluationCounts[4] / evaluationCounts.total) * 100}%` }}>.</div>
                                                </div>
                                            </li>
                                            <li>
                                                3
                                                <FontAwesomeIcon icon={faStar} className='icon-star' style={{ marginLeft: "3px" }} />
                                                <span style={{ marginLeft: "3px" }} >({evaluationCounts[3]})</span>
                                                <div className='bar'>
                                                    <div className='sous-bar' style={{ width: `${(evaluationCounts[3] / evaluationCounts.total) * 100}%` }}>.</div>
                                                </div>
                                            </li>
                                            <li>
                                                2
                                                <FontAwesomeIcon icon={faStar} className='icon-star' style={{ marginLeft: "3px" }} />
                                                <span style={{ marginLeft: "3px" }} >({evaluationCounts[2]})</span>
                                                <div className='bar'>
                                                    <div className='sous-bar' style={{ width: `${(evaluationCounts[2] / evaluationCounts.total) * 100}%` }}>.</div>
                                                </div>
                                            </li>
                                            <li>
                                                1
                                                <FontAwesomeIcon icon={faStar} className='icon-star' style={{ marginLeft: "3px" }} />
                                                <span style={{ marginLeft: "3px" }} >({evaluationCounts[1]})</span>
                                                <div className='bar'>
                                                    <div className='sous-bar' style={{ width: `${(evaluationCounts[1] / evaluationCounts.total) * 100}%` }}>.</div>
                                                </div>
                                            </li>
                                        </ul>

                                    </div>
                                    <div className='box-evaluer-right'>
                                        <h3>Evaluer le produit</h3>
                                        <div class="rate">

                                            <input
                                                type="radio"
                                                id="star5"
                                                name="rate"
                                                value="5"
                                                onClick={(event) => handleStarClick(event, 5)}
                                            />
                                            <label for="star5" title="text">5 stars</label>
                                            <input
                                                type="radio"
                                                id="star4"
                                                name="rate"
                                                value="4"
                                                onClick={(event) => handleStarClick(event, 4)}
                                            />
                                            <label for="star4" title="text">4 stars</label>
                                            <input
                                                type="radio"
                                                id="star3"
                                                name="rate"
                                                value="3"
                                                onClick={(event) => handleStarClick(event, 3)}
                                            />
                                            <label for="star3" title="text">3 stars</label>
                                            <input
                                                type="radio"
                                                id="star2"
                                                name="rate"
                                                value="2"
                                                onClick={(event) => handleStarClick(event, 2)}
                                            />
                                            <label for="star2" title="text">2 stars</label>
                                            <input
                                                type="radio"
                                                id="star1"
                                                name="rate"
                                                value="1"
                                                onClick={(event) => handleStarClick(event, 1)} />
                                            <label for="star1" title="text">1 star</label>
                                        </div>
                                        <h3>Commentaires</h3>
                                        <div className="commentaires">
                                            {comments.length === 0 ? (
                                                <p style={{ color: "#00000085", }}>No comments yet</p>
                                            ) : (
                                                comments.map((comment) => (
                                                    <div
                                                        className="containerComm"
                                                        key={comment.id_cmnt}
                                                        style={{
                                                            backgroundColor: comment.utilisateur.id === authState.id ? "rgb(150, 179, 240)" : "rgb(212, 219, 234)",
                                                        }}
                                                    >
                                                        <p>{comment.texte}</p>
                                                        <br /><br />
                                                        <span className="time-right">
                                                            {comment.date_cmnt} par:{" "}
                                                            {comment.utilisateur.role === "proprietaireMagasin" ? (
                                                                <React.Fragment>
                                                                    <img src={comment.produit.magasin.imageM} alt="" />{" "}
                                                                    {comment.produit.magasin.nomMag}
                                                                </React.Fragment>
                                                            ) : (
                                                                comment.utilisateur.nom_utilisateur
                                                            )}
                                                        </span>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                        <div className='inputComm'>
                                            <form name="message" action="">
                                                <input name="comm" type="text" id="comm" onChange={(e) => setNewComment({ ...newComment, texte: e.target.value })} />
                                                <FontAwesomeIcon icon={faPaperPlane} className='faPaperPlane' onClick={() => createCommentaire(newComment)} />
                                            </form>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> </>
            )}
            <Footer />
        </>
    )
}
