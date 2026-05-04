import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../helpers/AuthContext';
import CloudinaryService from '../services/CloudinaryService';
import HeaderVendeur from './comp/header';
import '../cssfiles/font-family.css';
import '../cssfiles/styleClient.css';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import Footer from './../PagesClient/comp/footer';

function AjouterProduit() {
  


  const DEFAULT_PRODUCT_IMAGE_URL = 'http://res.cloudinary.com/dosaz9hwm/image/upload/v1686283330/E-commerce/nhjr5cqgb4cynm6wisux.png';
  const [imageURL, setImageURL] = useState(DEFAULT_PRODUCT_IMAGE_URL);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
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
  };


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

  const storedMagasinData = localStorage.getItem('magasinData');
  const [magasin, setMagasin] = useState(
    storedMagasinData ? JSON.parse(storedMagasinData) : []
  );
  const idMag = magasin.idMag;
  //objet de produit
  const idmagasin = magasin.idMag;
  const dateToday = new Date();
  const formattedDate = dateToday.toISOString().split("T")[0];
  console.log(formattedDate)
  const [formValues, setFormValues] = useState({
    sousCategorie: {
      idSousCat: ""
    },
    nom_prod: '',
    marque: '',
    couleur: '',
    modele: '',
    description_prod: '',
    fiche_tech: '',
    motCle: '',
    stock: 1,
    prix_prod: '',
    magasin: {
      idMag: idMag
    },
    prix_promo: "",
    size: ""
  });

  const onInputChange = (e) => (
    e.preventDefault(),
    setFormValues({ ...formValues, [e.target.name]: e.target.value })
  )
  const onSousCategorieChange = (selectedSousCategorie) => {
    setFormValues({
      ...formValues,
      sousCategorie: {
        ...formValues.sousCategorie,
        idSousCat: selectedSousCategorie.idSousCat,
      },
    });
    console.log(selectedSousCategorie)
  };

  const Chercher = async (e) => {
    e.preventDefault();
    const response = await axios.get(`http://localhost:8080/myMagasin/${id}`);
    const idMaga = response.data.idMag;
    formValues.magasin.idMag = idMaga


  };
  const SubmitProduit = async (e) => {
    e.preventDefault();
    await Chercher(e);

    console.log(magasin.idMag);
    await axios.post("http://localhost:8080/addProduit", formValues)
      .then((response) => {
        const createdProductId = response.data.id_prod;
        console.log(createdProductId);
        submitImage(createdProductId);
        navigate1('/GererProduits');
      })
      .catch((error) => {
        console.error(error);
      });


  };
  console.log(formValues)

  ///

  useEffect(() => {
    setImageURL(DEFAULT_PRODUCT_IMAGE_URL);
  }, []);




  const [secondaryImages, setSecondaryImages] = useState([]);
  const [defaultImg, setDefaultImg] = useState(
    {
      0: false,
      1: false,
      2: false,
      3: false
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
      }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };


  console.log(defaultImg)

  const submitImage = (createdProductId) => {
    console.log(selectedFile);

    setIsLoading(true);

    const cloudinaryProductImageRequest = new FormData();

    // Add principal image
    cloudinaryProductImageRequest.append("file", selectedFile);
    cloudinaryProductImageRequest.append("upload_preset", "FunshopDz");
    cloudinaryProductImageRequest.append("folder", "E-commerce");

    // Add secondary images
    for (let i = 0; i < 4; i++) {
      const secondaryImageInput = document.getElementById(`secondary-image-input-${i}`);
      if (secondaryImageInput && secondaryImageInput.files && secondaryImageInput.files[0]) {
        cloudinaryProductImageRequest.append(`file-${i}`, secondaryImageInput.files[0]);
      }
    }

    CloudinaryService.uploadMultipleImages(cloudinaryProductImageRequest)
      .then((imageUrls) => {
        const productUploadValues = [
          {
            imageURL: imageUrls[0], // Add principal image URL here
            type: 'principale',
            produit: { id_prod: createdProductId },
          },
          {
            imageURL: imageUrls[1],
            type: 'secondaire',
            produit: { id_prod: createdProductId },
          },
          {
            imageURL: imageUrls[2],
            type: 'secondaire',
            produit: { id_prod: createdProductId },
          },
          {
            imageURL: imageUrls[3],
            type: 'secondaire',
            produit: { id_prod: createdProductId },
          },
        ];

        postImages(productUploadValues);
      })
      .catch((error) => {
        console.error(error);
      });
  };


  const postImages = async (productUploadValues) => {
    console.log("posting images...");

    await axios
      .post("http://localhost:8080/add-item/images", productUploadValues)
      .then((response) => {
        console.log("images added successfully!");
        console.log(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
      });
  };

  //filtrer les sousCategories
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };
  const filteredSubcategories = souscategorie.filter(
    (subCategory) => subCategory.categorie.id_cat == selectedCategory
  );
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
          <center>add a product</center>
        </h3>
        <hr />
        <div className="input-formulaire-produit">
          <form action="" className='ajouterProdForm' onSubmit={SubmitProduit} >
            <label htmlFor="categorie">Category * :</label><br />
            <select onChange={handleCategoryChange}>
              <option>select</option>
              {
                categories.map((categorie, index) => (
                  <option key={index} value={categorie.id_cat}>{categorie.nom}</option>
                ))
              }
            </select>
            <br />
            <label htmlFor="sousCategorie">sub Category * :</label><br />
            <select onChange={(e) => onSousCategorieChange(filteredSubcategories.find(s => s.idSousCat === parseInt(e.target.value)))} value={formValues.id_souscat} name='id_souscat' required>
              <option>select</option>
              {
                filteredSubcategories.map((sousCategorie, index) => (
                  <option key={index} value={sousCategorie.idSousCat}>{sousCategorie.nomSousCat}</option>
                ))
              }
            </select>
            <br />
            <label htmlFor="name">Name :</label><br />
            <input type="text" id="name" name="nom_prod" placeholder="" onChange={(e) => onInputChange(e)} value={formValues.nom_prod} required />
            <br />
            <label htmlFor="marque">brand :</label><br />
            <input type="text" name="marque" placeholder="" onChange={(e) => onInputChange(e)} value={formValues.marque} required />
            <br />
            <label htmlFor="model">Model * :</label><br />
            <input type="text" name="modele" placeholder="" onChange={(e) => onInputChange(e)} value={formValues.modele} required />
           
            <br />
            <label htmlFor="size">size :</label><br />
            <input type="text" name="size" placeholder="" onChange={(e) => onInputChange(e)} value={formValues.size} />
            <br />
            <label htmlFor="description">Description :</label><br />
            <textarea type="text" name="description_prod" onChange={(e) => onInputChange(e)} value={formValues.description_prod} placeholder="" />
            <br />

            <label htmlFor="fiche">Technical infos  :</label><br />
            <textarea type="text" name="fiche_tech" onChange={(e) => onInputChange(e)} value={formValues.fiche_tech} placeholder="" required />
            <br />
            <label htmlFor="Mote">Keywords :</label><br />
            <input type="text" name="motCle" onChange={(e) => onInputChange(e)} value={formValues.motCle} required />
           
            <br />
            <label htmlFor="quantite">Quantity  :</label><br />
            <input type="number" name="stock" onChange={(e) => onInputChange(e)} placeholder="" min={1} value={formValues.stock} required />
            <br />
            <label htmlFor="prix_prod">Price :</label><br />
            <input type="number" name="prix_prod" placeholder="" min={1} onChange={(e) => onInputChange(e)} value={formValues.prix_prod} required /><span>DA</span>
            <br />
            <label htmlFor="prix_promo">Promotional Price :</label><br />
            <input type="number" name="prix_promo" placeholder="" onChange={(e) => onInputChange(e)} value={formValues.prix_promo} /><span>DA</span>
            <br />


            <hr />
            <h4>
              <center>product images</center>
            </h4>
            <hr />
            <div className="imagesFormulaire">
              <div className="imgFormulaire">
                <div id="image-container-1">
                  <img src={defaultImg[0] ? selectedImages[0] : imageURL} alt="" />
                </div>
                <button type="button" className="btnphoto" style={{ position: "relative" }}>
                  <span style={{ position: "absolute", cursor: 'pointer' }}>upload</span>
                  <input type="file" id="secondary-image-input-0" accept="image/*" onChange={(e) => handleSecondaryImageChange(e, 0)} />
                </button>
              </div>
              <div className="imgFormulaire">
                <div id="image-container-2">
                  <img src={defaultImg[1] ? selectedImages[1] : imageURL} alt="" />
                </div>
                <button type="button" className="btnphoto" style={{ position: "relative" }}>
                  <span style={{ position: "absolute", cursor: 'pointer' }}>upload</span>
                  <input type="file" id="secondary-image-input-1" accept="image/*" onChange={(e) => handleSecondaryImageChange(e, 1)} />
                </button>
              </div>
              <div className="imgFormulaire">
                <div id="image-container-3">
                  <img src={defaultImg[2] ? selectedImages[2] : imageURL} alt="" />
                </div>
                <button type="button" className="btnphoto" style={{ position: "relative" }}>
                  <span style={{ position: "absolute", cursor: 'pointer' }}>upload</span>
                  <input type="file" id="secondary-image-input-2" accept="image/*" onChange={(e) => handleSecondaryImageChange(e, 2)} />
                </button>
              </div>
              <div className="imgFormulaire">
                <div id="image-container-4">
                  <img src={defaultImg[3] ? selectedImages[3] : imageURL} alt="" />
                </div>
                <button type="button" className="btnphoto" style={{ position: "relative" }}>
                  <span style={{ position: "absolute", cursor: 'pointer' }}>upload</span>
                  <input type="file" id="secondary-image-input-3" accept="image/*" onChange={(e) => handleSecondaryImageChange(e, 3)} />
                </button>
              </div>
            </div>


            <div className="btnFormulaireProduit">

              <button type="button" onClick={annuler}>
                <span>cancel</span>
              </button>
              <button type="submit">
                <span>add</span>
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />


    </>
  )
}
export default AjouterProduit;
