import { React, useEffect, useState, useContext } from 'react';
import '../cssfiles/font-family.css';
import '../cssfiles/styleClient.css';
import Header from './comp/header';
import { AuthContext } from '../helpers/AuthContext';  
import axios from 'axios'; 
import { useNavigate, useParams } from 'react-router-dom';


function TraiterUneCommande() {

  

    
  const { authState, setAuthState } = useContext(AuthContext);
  const articlesInfo = JSON.parse(localStorage.getItem('articlesInfo'));
    
  const [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();

  const totalPrice = articlesInfo && articlesInfo.length > 0
    ? articlesInfo.reduce((total, article) => {
        const price = article[0].produit.prix_prod;
        const quantity = article[0].quantite;
        return total + price * quantity;
      }, 0)
    : 0;

  const nomMag = articlesInfo && articlesInfo.length > 0
    ? articlesInfo[0][0].produit.magasin.nomMag
    : '';

    const nomArticles = articlesInfo && articlesInfo.length > 0
    ? articlesInfo.map((articleGroup) => articleGroup[0].produit.nom_prod).join('\n')
    : '';


    


  const handlePrint = () => {
    const fraisLivraisonValue = document.getElementById("fraisLivraisonInput").value;

    const printWindow = window.open('', '_blank');
    printWindow.document.open();
    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Impression d'étiquette d'expédition</title>
        <link rel="stylesheet" type="text/css" href="http://localhost:3000/src/cssfiles/styleClient.css">
      </head>
      <body>
        <div class="box-formulaire-produit" style="width: 70%;">
          <h4>
            <center>Traitement de la commande :</center>
          </h4>
          <hr />
          <div class="input-formulaire-produit">
            <form action="" class='ajouterProdForm'>
              <label htmlFor="numCom">Num de la commande :</label><br />
              <input type="number" id="numCom" name="numCom" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).id_cmd}" readOnly />
              <br />
              <label htmlFor="dateComm">Date de la commande :</label><br />
              <input type="text" name="dateComm" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).date_cmd}" readOnly />
              <br />
              <label htmlFor="ProdComm">Les produits commandés : </label><br />
              <textarea name="ProdComm" placeholder="" readOnly style="height: 140px;">${nomArticles}</textarea>


              <br />
              <label htmlFor="livComm">Frais de livraison :</label><br />
            <input type="number" name="fraisLivraison" placeholder=" Entrer le prix de la livraison" min="0" required value="${fraisLivraisonValue}" readOnly/><span>DA</span>

              <br />
              <label htmlFor="totalComm">Totale de la commmande :</label><br />
              <input type="number" name="totalComm" placeholder="" value="${totalPrice}" readOnly/>
  
              <br />
              <hr />
              <h4>
                <center>Destinataire :</center>
              </h4>
              <hr />
              <label htmlFor="nomDis">Nom :</label><br />
              <input type="text" name="nomDis" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).client.nom}" readOnly />
              <br />
              <label htmlFor="prenDis">Prénom :</label><br />
              <input type="text" name="prenDis" value="${JSON.parse(localStorage.getItem('commandeInfo')).client.prenom}" readOnly />
              <br />
              <label htmlFor="numTel">Numéro de téléphone :</label><br />
              <input type="number" name="numTel" value="${JSON.parse(localStorage.getItem('commandeInfo')).client.numtel}" readOnly />
              <br />
              <label htmlFor="emailDis">Email : </label><br />
              <input type="email" name="emailDis" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).client.email}" readOnly />
              <br />
              <label htmlFor="addDis">adresse de livraison :</label><br />
              <input type="text" name="addDis" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).adr_livraison}" readOnly/>
              <br />
              <label htmlFor="modeP">mode de livraison choisi :</label><br />
              <input type="text" name="modeP" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).meth_livraison}" readOnly/>
              <br />
              <label htmlFor="modeP">mode de paiement choisi :</label><br />
              <input type="text" name="modeP" placeholder="" value="${JSON.parse(localStorage.getItem('commandeInfo')).meth_payement}" readOnly/>
              <br />
              <hr />
              <h4>
                <center>Expéditeur :</center>
              </h4>
              <hr />
              <br />
              <label htmlFor="Mag">Magasin :</label><br />
              <input type="text" name="Mag" placeholder="" value="${nomMag}" readOnly/>
              <br />
              <label htmlFor="trai">Traité par :</label><br />
              <input type="text" name="trai" placeholder="" value="${authState.nom} ${authState.prenom}" readOnly />
              <br />
            </form>
          </div>
          <script type="text/javascript">
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              };
            };
          </script>
        </div>
      </body>
    </html>
  `);
    printWindow.document.close();
  };


  const commandeInfo = JSON.parse(localStorage.getItem('commandeInfo'));
  const [date_livraison_estimee, setDate_livraison_estimee] = useState('');
  const handleDataSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior
    
    try {
        const dateObject = new Date(date_livraison_estimee);
      // Make the POST request to send the data to the backend
      await axios.post(
        `http://localhost:8080/saveCommandData/${commandeInfo.id_cmd}/${authState.id}/${dateObject}`,
        {}
      );
      
      setIsLoading(true);
      navigate('/Commandes');
      
      // Handle the response if needed
      console.log("iiiiiiii" + date_livraison_estimee);
    } catch (error) {
      // Handle the error if the request fails
      console.error(error);
    }
  };
    // User has to be logged in to access this page
    useEffect(() => {
      console.log("authState status is " + authState.status);
      console.log("authState id is " + authState.id);
  
      if (authState.status === 'undefined') {
          setIsLoading(true);
      } else {
          setIsLoading(false);
      }
  
      if (!authState.status || (authState.role !== 'proprietaireMagasin' && authState.role !== 'gestionnaireMagsin')) {
        navigate('/login');
      }
  
  }, [authState, navigate]);

    return (
        <>
            <Header />
            <div className="box-formulaire-produit" style={{ width: "70%" }}>
                <h4>
                    <center>Traitement de la commande :</center>
                </h4>
                <hr />
                <div className="input-formulaire-produit" >
                <form className='ajouterProdForm' onSubmit={handleDataSubmit}>
                        <label htmlFor="numCom">Num de la commande :</label><br />
                        <input type="number" id="numCom" name="numCom" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).id_cmd} readOnly />
                        <br />
                        <label htmlFor="dateComm">Date de la commande :</label><br />
                        <input type="text" name="dateComm" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).date_cmd} readOnly />
                        <br />
                        <label htmlFor="ProdComm">Les produits commandés : </label><br />
                        <textarea name="ProdComm" placeholder="" readOnly>{nomArticles}</textarea>

                        <br />
                        <label htmlFor="fraisLivraison">Frais de livraison :</label><br />
                        <input type="text" id="fraisLivraisonInput" name="fraisLivraison" placeholder=" Entrer le prix de la livraison" min={0} required/>
                        <br />
                        <label htmlFor="date_livraison_estimee">Date de livraison estimée:</label><br />
                        <input type="date" name="date_livraison_estimee" required onChange={(e) => setDate_livraison_estimee(e.target.value)}/>

                        <br />
                        <label htmlFor="totalComm">Totale de la commmande :</label><br />
                        <input type="number" name="totalComm" placeholder="" value={totalPrice} readOnly/>
    
                        <br />
                        <hr />
                        <h4>
                            <center>Destinataire :</center>
                        </h4>
                        <hr />
                        <label htmlFor="nomDis">Nom :</label><br />
                        <input type="text" name="nomDis" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).client.nom} readOnly />
                        <br />
                        <label htmlFor="prenDis">Prénom :</label><br />
                        <input type="text" name="prenDis" value={JSON.parse(localStorage.getItem('commandeInfo')).client.prenom} readOnly />
                        <br />
                        <label htmlFor="numTel">Numéro de téléphone :</label><br />
                        <input type="number" name="numTel" value={JSON.parse(localStorage.getItem('commandeInfo')).client.numtel} readOnly />
                        <br />
                        <label htmlFor="emailDis">Email : </label><br />
                        <input type="email" name="emailDis" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).client.email} readOnly />
                        <br />
                        <label htmlFor="addDis">adresse de livraison :</label><br />
                        <input type="text" name="addDis" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).adr_livraison} readOnly/>
                        <br />
                        <label htmlFor="modeP">mode de livraison choisi :</label><br />
                        <input type="text" name="modeP" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).meth_livraison} readOnly/>
                        <br />
                        <label htmlFor="modeP">mode de paiement choisi :</label><br />
                        <input type="text" name="modeP" placeholder="" value={JSON.parse(localStorage.getItem('commandeInfo')).meth_payement} readOnly/>
                        <br />
                        <hr />
                        <h4>
                            <center>Expéditeur :</center>
                        </h4>
                        <hr />
                        <br />
                        <label htmlFor="Mag">Magasin :</label><br />
                        <input type="text" name="Mag" placeholder="" value={nomMag} readOnly/>
                        <br />
                        <label htmlFor="trai">Traité par :</label><br />
                        <input type="text" name="trai" placeholder="" value={authState.nom+" "+authState.prenom} readOnly />
                        
                        <br />


                        <div className="btnFormulaireProduit">
              <button type="button">
                <span>Annuler</span>
              </button>
              <button type="button" className="imprimer" onClick={handlePrint}>
                <span>Imprimer l'étiquette d'expédition</span>
              </button>
              <button type="submit">
                <span>Terminer</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default TraiterUneCommande;